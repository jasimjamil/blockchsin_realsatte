const { expect } = require("chai");
const { ethers } = require("hardhat");

const docHash = (text) => ethers.sha256(ethers.toUtf8Bytes(text));
const input = (plotId, city = "Lahore", doc = "deed-" + plotId) => ({
  plotId,
  city,
  location: "DHA Phase 6",
  areaSqft: 2250,
  docHash: docHash(doc),
  uri: "",
});

describe("MilkiyatRegistry", function () {
  let registry, registrar, ali, sara, stranger;

  beforeEach(async () => {
    [registrar, ali, sara, stranger] = await ethers.getSigners();
    registry = await ethers.deployContract("MilkiyatRegistry");
  });

  it("registrar registers a property and the owner gets the deed NFT", async () => {
    await expect(registry.registerProperty(ali.address, input("P-101")))
      .to.emit(registry, "PropertyRegistered")
      .withArgs(1, ali.address, "Lahore", "P-101", docHash("deed-P-101"));

    expect(await registry.ownerOf(1)).to.equal(ali.address);
    expect(await registry.tokenOfPlot("Lahore", "P-101")).to.equal(1);
    const [prop, owner, price] = await registry.getProperty(1);
    expect(prop.plotId).to.equal("P-101");
    expect(prop.areaSqft).to.equal(2250);
    expect(owner).to.equal(ali.address);
    expect(price).to.equal(0);
    const history = await registry.getHistory(1);
    expect(history.length).to.equal(1);
    expect(history[0].owner).to.equal(ali.address);
    expect(await registry.propertiesOf(ali.address)).to.deep.equal([1n]);
  });

  it("rejects registering the same plot twice (no double registration)", async () => {
    await registry.registerProperty(ali.address, input("P-101"));
    await expect(registry.registerProperty(sara.address, input("P-101"))).to.be.revertedWith(
      "Plot already registered"
    );
    // Same plot number in a different city is a different plot
    await registry.registerProperty(sara.address, input("P-101", "Karachi"));
    expect(await registry.totalProperties()).to.equal(2);
  });

  it("only a registrar can register", async () => {
    await expect(
      registry.connect(stranger).registerProperty(stranger.address, input("P-1"))
    ).to.be.revertedWithCustomError(registry, "AccessControlUnauthorizedAccount");
    expect(await registry.isRegistrar(registrar.address)).to.equal(true);
    expect(await registry.isRegistrar(stranger.address)).to.equal(false);
  });

  it("validates inputs", async () => {
    await expect(registry.registerProperty(ethers.ZeroAddress, input("P-1"))).to.be.revertedWith(
      "Owner address required"
    );
    await expect(
      registry.registerProperty(ali.address, { ...input("P-1"), docHash: ethers.ZeroHash })
    ).to.be.revertedWith("Document hash required");
    await expect(registry.registerProperty(ali.address, input(""))).to.be.revertedWith(
      "Plot ID and city required"
    );
  });

  it("verifies the original document and catches a tampered one", async () => {
    await registry.registerProperty(ali.address, input("P-101"));
    expect(await registry.verifyDocument(1, docHash("deed-P-101"))).to.equal(true);
    expect(await registry.verifyDocument(1, docHash("deed-P-101 (edited)"))).to.equal(false);
  });

  it("escrow sale: buyer pays, seller gets paid, ownership moves in one tx", async () => {
    await registry.registerProperty(ali.address, input("P-101"));
    const price = ethers.parseEther("2");

    await expect(registry.connect(ali).listForSale(1, price))
      .to.emit(registry, "Listed")
      .withArgs(1, ali.address, price);
    expect(await registry.listedProperties()).to.deep.equal([1n]);

    await expect(registry.connect(sara).buy(1, { value: price }))
      .to.changeEtherBalances([ali, sara], [price, -price]);

    expect(await registry.ownerOf(1)).to.equal(sara.address);
    expect(await registry.salePrice(1)).to.equal(0);
    expect(await registry.listedProperties()).to.deep.equal([]);

    const history = await registry.getHistory(1);
    expect(history.length).to.equal(2);
    expect(history[1].owner).to.equal(sara.address);
    expect(history[1].priceWei).to.equal(price);
    expect(history[1].kind).to.equal(1);
    expect(await registry.propertiesOf(ali.address)).to.deep.equal([]);
    expect(await registry.propertiesOf(sara.address)).to.deep.equal([1n]);
  });

  it("rejects bad sales", async () => {
    await registry.registerProperty(ali.address, input("P-101"));
    const price = ethers.parseEther("1");

    await expect(registry.connect(stranger).listForSale(1, price)).to.be.revertedWith(
      "Only the owner can list"
    );
    await expect(registry.connect(sara).buy(1, { value: price })).to.be.revertedWith(
      "Property is not for sale"
    );
    await registry.connect(ali).listForSale(1, price);
    await expect(registry.connect(sara).buy(1, { value: price - 1n })).to.be.revertedWith(
      "Send the exact price"
    );
    await expect(registry.connect(ali).buy(1, { value: price })).to.be.revertedWith(
      "You already own this property"
    );
    await registry.connect(ali).cancelListing(1);
    await expect(registry.connect(sara).buy(1, { value: price })).to.be.revertedWith(
      "Property is not for sale"
    );
  });

  it("blocks normal NFT transfers (ownership changes only via sale or registrar)", async () => {
    await registry.registerProperty(ali.address, input("P-101"));
    await expect(
      registry.connect(ali).transferFrom(ali.address, sara.address, 1)
    ).to.be.revertedWith("Transfers only via sale or registrar");
    await expect(
      registry.connect(ali)["safeTransferFrom(address,address,uint256)"](ali.address, sara.address, 1)
    ).to.be.revertedWith("Transfers only via sale or registrar");
    expect(await registry.ownerOf(1)).to.equal(ali.address);
  });

  it("registrar can transfer for inheritance and it shows in history", async () => {
    await registry.registerProperty(ali.address, input("P-101"));
    await registry.connect(ali).listForSale(1, ethers.parseEther("1"));

    await expect(registry.registrarTransfer(1, sara.address, "Inheritance"))
      .to.emit(registry, "RegistrarTransferred")
      .withArgs(1, ali.address, sara.address, "Inheritance");

    expect(await registry.ownerOf(1)).to.equal(sara.address);
    expect(await registry.salePrice(1)).to.equal(0);
    const history = await registry.getHistory(1);
    expect(history[1].kind).to.equal(2);

    await expect(
      registry.connect(stranger).registrarTransfer(1, stranger.address, "steal")
    ).to.be.revertedWithCustomError(registry, "AccessControlUnauthorizedAccount");
  });
});
