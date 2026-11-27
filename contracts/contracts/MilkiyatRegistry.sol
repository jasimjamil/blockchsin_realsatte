// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {ERC721URIStorage} from "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title Milkiyat: tamper-proof property registry on Avalanche
 * @notice Every registered property is an NFT (a digital title deed).
 *  - Only a registrar (land authority) can register a property.
 *  - A plot can be registered only once, which stops double registration.
 *  - Ownership changes only through an on-chain sale (escrow) or a registrar
 *    transfer. Normal NFT transfers are blocked, so the record can't be gamed.
 *  - Every owner is kept forever in the property's history (chain of title).
 *  - The deed document's SHA-256 hash is stored on-chain, so anyone can check
 *    whether a document is the original or has been tampered with.
 */
contract MilkiyatRegistry is ERC721URIStorage, AccessControl, ReentrancyGuard {
    bytes32 public constant REGISTRAR_ROLE = keccak256("REGISTRAR_ROLE");

    uint8 public constant KIND_REGISTERED = 0;
    uint8 public constant KIND_SOLD = 1;
    uint8 public constant KIND_REGISTRAR_TRANSFER = 2;

    struct Property {
        string plotId;
        string city;
        string location;
        uint256 areaSqft;
        bytes32 docHash;
        uint64 registeredAt;
    }

    struct OwnershipRecord {
        address owner;
        uint64 timestamp;
        uint256 priceWei;
        uint8 kind;
    }

    uint256 public totalProperties;

    mapping(uint256 => Property) private _properties;
    mapping(uint256 => OwnershipRecord[]) private _history;
    mapping(bytes32 => uint256) private _plotToToken;
    mapping(uint256 => uint256) public salePrice; // 0 = not for sale

    bool private _transferAuthorized;

    event PropertyRegistered(
        uint256 indexed tokenId,
        address indexed owner,
        string city,
        string plotId,
        bytes32 docHash
    );
    event Listed(uint256 indexed tokenId, address indexed seller, uint256 priceWei);
    event ListingCancelled(uint256 indexed tokenId);
    event Sold(uint256 indexed tokenId, address indexed seller, address indexed buyer, uint256 priceWei);
    event RegistrarTransferred(uint256 indexed tokenId, address indexed from, address indexed to, string reason);

    constructor() ERC721("Milkiyat Property Deed", "DEED") {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(REGISTRAR_ROLE, msg.sender);
    }

    // ---------------------------------------------------------------------
    // Registrar actions
    // ---------------------------------------------------------------------

    /// @dev Inputs are grouped in a struct to keep the function simple to call.
    struct RegisterInput {
        string plotId;
        string city;
        string location;
        uint256 areaSqft;
        bytes32 docHash;
        string uri;
    }

    function registerProperty(address owner, RegisterInput calldata input)
        external
        onlyRole(REGISTRAR_ROLE)
        returns (uint256 tokenId)
    {
        require(owner != address(0), "Owner address required");
        require(bytes(input.plotId).length > 0 && bytes(input.city).length > 0, "Plot ID and city required");
        require(input.docHash != bytes32(0), "Document hash required");

        bytes32 key = plotKey(input.city, input.plotId);
        require(_plotToToken[key] == 0, "Plot already registered");

        tokenId = ++totalProperties;
        _plotToToken[key] = tokenId;
        _properties[tokenId] = Property({
            plotId: input.plotId,
            city: input.city,
            location: input.location,
            areaSqft: input.areaSqft,
            docHash: input.docHash,
            registeredAt: uint64(block.timestamp)
        });

        _transferAuthorized = true;
        _mint(owner, tokenId);
        _transferAuthorized = false;

        if (bytes(input.uri).length > 0) {
            _setTokenURI(tokenId, input.uri);
        }

        _history[tokenId].push(OwnershipRecord(owner, uint64(block.timestamp), 0, KIND_REGISTERED));
        emit PropertyRegistered(tokenId, owner, input.city, input.plotId, input.docHash);
    }

    /// @notice For inheritance, court orders and similar cases.
    function registrarTransfer(uint256 tokenId, address to, string calldata reason)
        external
        onlyRole(REGISTRAR_ROLE)
    {
        require(to != address(0), "New owner address required");
        address from = _requireOwned(tokenId);
        require(from != to, "Already the owner");

        if (salePrice[tokenId] != 0) {
            delete salePrice[tokenId];
            emit ListingCancelled(tokenId);
        }

        _transferAuthorized = true;
        _transfer(from, to, tokenId);
        _transferAuthorized = false;

        _history[tokenId].push(OwnershipRecord(to, uint64(block.timestamp), 0, KIND_REGISTRAR_TRANSFER));
        emit RegistrarTransferred(tokenId, from, to, reason);
    }

    // ---------------------------------------------------------------------
    // Owner / buyer actions (escrow sale)
    // ---------------------------------------------------------------------

    function listForSale(uint256 tokenId, uint256 priceWei) external {
        require(_requireOwned(tokenId) == msg.sender, "Only the owner can list");
        require(priceWei > 0, "Price must be greater than 0");
        salePrice[tokenId] = priceWei;
        emit Listed(tokenId, msg.sender, priceWei);
    }

    function cancelListing(uint256 tokenId) external {
        require(_requireOwned(tokenId) == msg.sender, "Only the owner can cancel");
        require(salePrice[tokenId] != 0, "Not listed");
        delete salePrice[tokenId];
        emit ListingCancelled(tokenId);
    }

    /// @notice Pays the seller and moves ownership in ONE transaction.
    function buy(uint256 tokenId) external payable nonReentrant {
        uint256 price = salePrice[tokenId];
        require(price > 0, "Property is not for sale");
        require(msg.value == price, "Send the exact price");
        address seller = _requireOwned(tokenId);
        require(seller != msg.sender, "You already own this property");

        delete salePrice[tokenId];

        _transferAuthorized = true;
        _transfer(seller, msg.sender, tokenId);
        _transferAuthorized = false;

        _history[tokenId].push(OwnershipRecord(msg.sender, uint64(block.timestamp), price, KIND_SOLD));

        (bool ok, ) = payable(seller).call{value: price}("");
        require(ok, "Payment to seller failed");

        emit Sold(tokenId, seller, msg.sender, price);
    }

    // ---------------------------------------------------------------------
    // Views
    // ---------------------------------------------------------------------

    function plotKey(string memory city, string memory plotId) public pure returns (bytes32) {
        return keccak256(abi.encode(city, plotId));
    }

    /// @return tokenId 0 if the plot is not registered.
    function tokenOfPlot(string calldata city, string calldata plotId) external view returns (uint256) {
        return _plotToToken[plotKey(city, plotId)];
    }

    function getProperty(uint256 tokenId)
        external
        view
        returns (Property memory property, address owner, uint256 priceWei)
    {
        owner = _requireOwned(tokenId);
        return (_properties[tokenId], owner, salePrice[tokenId]);
    }

    function getHistory(uint256 tokenId) external view returns (OwnershipRecord[] memory) {
        _requireOwned(tokenId);
        return _history[tokenId];
    }

    function verifyDocument(uint256 tokenId, bytes32 docHash) external view returns (bool) {
        _requireOwned(tokenId);
        return _properties[tokenId].docHash == docHash;
    }

    function propertiesOf(address owner) external view returns (uint256[] memory ids) {
        ids = new uint256[](balanceOf(owner));
        uint256 n;
        for (uint256 id = 1; id <= totalProperties && n < ids.length; id++) {
            if (_ownerOf(id) == owner) ids[n++] = id;
        }
    }

    function listedProperties() external view returns (uint256[] memory ids) {
        uint256 count;
        for (uint256 id = 1; id <= totalProperties; id++) {
            if (salePrice[id] != 0) count++;
        }
        ids = new uint256[](count);
        uint256 n;
        for (uint256 id = 1; id <= totalProperties && n < count; id++) {
            if (salePrice[id] != 0) ids[n++] = id;
        }
    }

    function isRegistrar(address account) external view returns (bool) {
        return hasRole(REGISTRAR_ROLE, account);
    }

    // ---------------------------------------------------------------------
    // Internals
    // ---------------------------------------------------------------------

    /// @dev Blocks every transfer that doesn't come from a sale or the registrar.
    function _update(address to, uint256 tokenId, address auth) internal override returns (address) {
        require(_transferAuthorized, "Transfers only via sale or registrar");
        return super._update(to, tokenId, auth);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721URIStorage, AccessControl)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
