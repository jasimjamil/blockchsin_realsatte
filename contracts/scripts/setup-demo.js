// Prepares Demo Mode (judges can try Milkiyat without MetaMask):
//  1. gives the demo registrar account the REGISTRAR role on the contract
//  2. tops up the 3 demo accounts with a little test AVAX for fees
// Run with the contract deployer's key:
//   Fuji:  npm run setup:demo:fuji     Local: npm run setup:demo:local
const fs = require("fs");
const path = require("path");
const { ethers, network } = require("hardhat");

const FRONTEND = path.join(__dirname, "..", "..", "frontend", "src", "blockchain");
const TOP_UP = { owner: "0.05", registrar: "0.12", buyer: "0.12" }; // AVAX per account (target balance)

async function main() {
  const { chainId } = await ethers.provider.getNetwork();
  const addresses = JSON.parse(fs.readFileSync(path.join(FRONTEND, "addresses.json"), "utf8"));
  const demo = JSON.parse(fs.readFileSync(path.join(FRONTEND, "demo-accounts.json"), "utf8"))[chainId.toString()];
  const contractAddress = addresses[chainId.toString()];
  if (!contractAddress || !demo) throw new Error(`No contract or demo accounts configured for chain ${chainId}`);

  const [admin] = await ethers.getSigners();
  const registry = await ethers.getContractAt("MilkiyatRegistry", contractAddress, admin);
  console.log(`Contract: ${contractAddress} on ${network.name}`);
  console.log(`Admin:    ${admin.address} (${ethers.formatEther(await ethers.provider.getBalance(admin.address))} AVAX)`);

  const role = await registry.REGISTRAR_ROLE();
  if (await registry.hasRole(role, demo.registrar)) {
    console.log(`✔ Demo registrar ${demo.registrar} already has the REGISTRAR role`);
  } else {
    const tx = await registry.grantRole(role, demo.registrar);
    await tx.wait();
    console.log(`✔ Granted REGISTRAR role to demo registrar ${demo.registrar}`);
  }

  for (const [name, target] of Object.entries(TOP_UP)) {
    const addr = demo[name];
    const balance = await ethers.provider.getBalance(addr);
    const want = ethers.parseEther(target);
    if (balance >= want) {
      console.log(`✔ Demo ${name} ${addr} has ${ethers.formatEther(balance)} AVAX`);
      continue;
    }
    const tx = await admin.sendTransaction({ to: addr, value: want - balance });
    await tx.wait();
    console.log(`✔ Sent ${ethers.formatEther(want - balance)} AVAX to demo ${name} ${addr}`);
  }
  console.log("\nDemo Mode is ready.");
}

main().catch((err) => {
  console.error(err.shortMessage || err.message || err);
  process.exitCode = 1;
});
