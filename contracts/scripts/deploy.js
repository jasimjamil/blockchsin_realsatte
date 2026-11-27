// Deploys MilkiyatRegistry and writes the ABI and address into the frontend
// (frontend/src/blockchain/addresses.json, keyed by chain id).
//   Local: npm run deploy:local   (needs `npx hardhat node` running)
//   Fuji:  npm run deploy:fuji    (needs: npx hardhat vars set FUJI_PRIVATE_KEY)
const fs = require("fs");
const path = require("path");
const { ethers, network, artifacts } = require("hardhat");

const FUJI_FAUCET = "https://build.avax.network/console/primary-network/faucet";
const FUJI_EXPLORER = "https://subnets-test.avax.network/c-chain";

async function main() {
  const configured = network.config.accounts;
  const noKey = Array.isArray(configured) && configured.length === 0 && network.name !== "hardhat";
  const signers = noKey ? [] : await ethers.getSigners();
  if (signers.length === 0) {
    console.error(
      `No deployer account for network "${network.name}".\n` +
        "Save your test wallet's private key first:\n" +
        "  npx hardhat vars set FUJI_PRIVATE_KEY\n" +
        "(use a NEW wallet that only holds faucet AVAX; see DEPLOY.md)"
    );
    process.exitCode = 1;
    return;
  }
  const [deployer] = signers;
  const isLocal = ["hardhat", "localhost"].includes(network.name);

  if (!isLocal) {
    const balance = await ethers.provider.getBalance(deployer.address);
    console.log(`Deployer (Registrar): ${deployer.address}`);
    console.log(`Balance: ${ethers.formatEther(balance)} AVAX`);
    if (balance === 0n) {
      console.error(`This wallet has no AVAX. Get free test AVAX here, then run again:\n  ${FUJI_FAUCET}`);
      process.exitCode = 1;
      return;
    }
    console.log("Deploying… (this takes a few seconds)");
  }

  const registry = await ethers.deployContract("MilkiyatRegistry");
  await registry.waitForDeployment();
  const address = await registry.getAddress();
  const { chainId } = await ethers.provider.getNetwork();

  console.log(`MilkiyatRegistry deployed to ${address} on ${network.name} (chain ${chainId})`);
  console.log(`Registrar: ${deployer.address}`);

  const outDir = path.join(__dirname, "..", "..", "frontend", "src", "blockchain");
  fs.mkdirSync(outDir, { recursive: true });

  const { abi } = await artifacts.readArtifact("MilkiyatRegistry");
  fs.writeFileSync(path.join(outDir, "MilkiyatRegistry.abi.json"), JSON.stringify(abi, null, 2) + "\n");

  const addressesFile = path.join(outDir, "addresses.json");
  const addresses = fs.existsSync(addressesFile) ? JSON.parse(fs.readFileSync(addressesFile, "utf8")) : {};
  addresses[chainId.toString()] = address;
  fs.writeFileSync(addressesFile, JSON.stringify(addresses, null, 2) + "\n");
  console.log(`Wrote ABI and address to ${path.relative(process.cwd(), outDir)}`);

  if (chainId === 43113n) {
    console.log(`\nView on the explorer: ${FUJI_EXPLORER}/address/${address}`);
    console.log("Next: commit and push frontend/src/blockchain/addresses.json, then restart the website.");
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
