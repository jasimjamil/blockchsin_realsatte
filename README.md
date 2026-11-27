# Milkiyat 🏠⛓️

**Tamper-proof property registry on Avalanche.** Built for the Avalanche Team1 × GDGoC GIKI BASECAMP hackathon.

**Tracks:** 🏦 Real-World Assets (RWA) · 🇵🇰 Social Impact · 🖼 Gaming & NFTs (ownership platforms)

## The problem
In Pakistan, fake registries, plots sold to several buyers, housing-society file scams and slow paper-based transfers cause huge losses and endless court cases. Paper records can be changed. Blockchain records can't.

## What Milkiyat does
1. **Apply:** the owner submits plot details and the deed document. The browser computes the deed's SHA-256 fingerprint.
2. **Registrar approves:** the land authority verifies the papers and records the property on Avalanche as an **NFT title deed**.
3. **Verify:** anyone (no login) can look up a plot, see the **current owner and full chain of title**, and upload a document to see if it is **original or tampered**.
4. **Sell with escrow:** the owner lists the property. The buyer pays in AVAX, and the contract moves **payment and ownership in one transaction**.
5. **Certificate:** printable ownership certificate with a QR code that opens the live verification page.

Built-in fraud protection (enforced by the smart contract):
- A plot can be registered **only once** (no double registration)
- Only the **registrar** can register
- Normal NFT transfers are **blocked**: ownership changes only through an escrow sale or a registrar transfer (inheritance, court order)
- History is **append-only**

## Smart contract
- `contracts/contracts/MilkiyatRegistry.sol` (Solidity 0.8.24, OpenZeppelin ERC-721 + AccessControl + ReentrancyGuard)
- **Fuji address:** [`0xbDAb5D608B166a8a5E248436025D401D47B95293`](https://subnets-test.avax.network/c-chain/address/0xbDAb5D608B166a8a5E248436025D401D47B95293) (Avalanche Fuji C-Chain)
- Tests: `cd contracts && npm install && npx hardhat test`

## Project structure
| Folder | What |
|---|---|
| `contracts/` | Hardhat project: smart contract, tests, deploy script, Remix-ready flat file |
| `frontend/` | React app (Core Wallet, ethers.js v6, Firebase optional) |
| `backend/` | NestJS API from the team (not used in the demo; future: KYC, notifications, search) |

## Run it
See **[DEPLOY.md](DEPLOY.md)** for the step-by-step deploy (Remix + Core Wallet) and demo guide.

```bash
cd frontend
npm install
npm start
```

## Inspired by real projects
- **Balcony × Bergen County, NJ**: ~370,000 property deeds being recorded on Avalanche
- **Dubai Land Department × Prypco Mint**: government-backed tokenized title deeds and token ownership certificates
- **Propy**: smart-contract escrow for real-estate closings
- **Sindh government pilot (2025)**: blockchain for tamper-proof land records

## Roadmap
Fractional ownership from Rs 5,000 · property NFT as loan collateral (DeFi) · USDC settlement · AI price prediction · NADRA/CNIC KYC
