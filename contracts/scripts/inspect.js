// Prints everything stored in the MilkiyatRegistry contract, read directly
// from the blockchain (read-only, costs nothing, no key needed).
//   Fuji:  npm run inspect:fuji      Local: npm run inspect:local
const fs = require("fs");
const path = require("path");
const { ethers, network } = require("hardhat");

const KIND = ["Registered by registrar", "Sold (escrow)", "Registrar transfer"];
const EXPLORER = "https://subnets-test.avax.network/c-chain";

async function main() {
  const { chainId } = await ethers.provider.getNetwork();
  const addresses = JSON.parse(
    fs.readFileSync(path.join(__dirname, "..", "..", "frontend", "src", "blockchain", "addresses.json"), "utf8")
  );
  const address = addresses[chainId.toString()];
  if (!address) throw new Error(`No contract address for chain ${chainId}`);

  const abi = JSON.parse(
    fs.readFileSync(path.join(__dirname, "..", "..", "frontend", "src", "blockchain", "MilkiyatRegistry.abi.json"), "utf8")
  );
  const registry = new ethers.Contract(address, abi, ethers.provider);
  const code = await ethers.provider.getCode(address);
  const total = Number(await registry.totalProperties());
  const block = await ethers.provider.getBlockNumber();

  console.log("=====================================================================");
  console.log(` MILKIYAT: data read live from ${network.name} (chain ${chainId}), block ${block}`);
  console.log("=====================================================================");
  console.log(`Contract:   ${address}`);
  console.log(`Code size:  ${(code.length - 2) / 2} bytes of smart contract code on-chain`);
  if (chainId === 43113n) console.log(`Explorer:   ${EXPLORER}/address/${address}`);
  console.log(`Properties: ${total}`);

  for (let id = 1; id <= total; id++) {
    const [p, owner, price] = await registry.getProperty(id);
    const history = await registry.getHistory(id);
    console.log("\n---------------------------------------------------------------------");
    console.log(`DEED #${id}   Plot ${p.plotId}, ${p.city}`);
    console.log("---------------------------------------------------------------------");
    console.log(`  Location:       ${p.location}`);
    console.log(`  Area:           ${p.areaSqft} sq ft`);
    console.log(`  Registered:     ${new Date(Number(p.registeredAt) * 1000).toLocaleString()}`);
    console.log(`  Deed hash:      ${p.docHash}`);
    console.log(`  Current owner:  ${owner}`);
    console.log(`  For sale:       ${price > 0n ? ethers.formatEther(price) + " AVAX" : "no"}`);
    console.log(`  Chain of title (${history.length}):`);
    history.forEach((h, i) => {
      const when = new Date(Number(h.timestamp) * 1000).toLocaleString();
      const paid = h.priceWei > 0n ? `, ${ethers.formatEther(h.priceWei)} AVAX` : "";
      console.log(`    ${i + 1}. ${KIND[Number(h.kind)] || "Transfer"} → ${h.owner} (${when}${paid})`);
    });
  }
  console.log("\nThere is no function in the contract to edit or delete any of these records.");
}

main().catch((err) => {
  console.error(err.shortMessage || err.message || err);
  process.exitCode = 1;
});
