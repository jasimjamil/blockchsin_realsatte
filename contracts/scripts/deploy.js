// Deploys MilkiyatRegistry to a local Hardhat node and writes the ABI and
// address into the frontend. For Fuji, deploy from Remix (see ../DEPLOY.md)
// and paste the address into frontend/src/blockchain/addresses.json.
const fs = require("fs");
const path = require("path");
const { ethers, network, artifacts } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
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
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
