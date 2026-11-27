import { Contract, JsonRpcProvider, formatEther } from "ethers";
import abi from "./MilkiyatRegistry.abi.json";
import { CHAIN, CONTRACT_ADDRESS } from "./config";

let readProvider;
export const getReadProvider = () => {
  if (!readProvider) readProvider = new JsonRpcProvider(CHAIN.rpcUrl, CHAIN.chainId, { staticNetwork: true });
  return readProvider;
};

/** Read-only contract that works without a wallet (used by Verify, Market...). */
export const getReadContract = () => new Contract(CONTRACT_ADDRESS, abi, getReadProvider());

/** Contract connected to the user's wallet, for transactions. */
export const getWriteContract = (signer) => new Contract(CONTRACT_ADDRESS, abi, signer);

/** Same normalisation everywhere so "p-101 " and "P-101" are the same plot. */
export const normalizePlotId = (plotId) => plotId.trim().toUpperCase().replace(/\s+/g, " ");
export const normalizeCity = (city) => {
  const c = city.trim().toLowerCase();
  return c.charAt(0).toUpperCase() + c.slice(1);
};

export const KIND_LABELS = ["Registered by Registrar", "Sold on Milkiyat", "Registrar transfer"];

export const shortAddress = (addr) => (addr ? `${addr.slice(0, 6)}…${addr.slice(-4)}` : "");
export const formatAvax = (wei) => {
  const n = Number(formatEther(wei));
  return n.toLocaleString(undefined, { maximumFractionDigits: 4 });
};
export const formatDate = (unixSeconds) =>
  new Date(Number(unixSeconds) * 1000).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });

export async function fetchProperty(tokenId) {
  const c = getReadContract();
  const [p, owner, priceWei] = await c.getProperty(tokenId);
  return {
    tokenId: Number(tokenId),
    plotId: p.plotId,
    city: p.city,
    location: p.location,
    areaSqft: Number(p.areaSqft),
    docHash: p.docHash,
    registeredAt: Number(p.registeredAt),
    owner,
    priceWei,
    forSale: priceWei > 0n,
  };
}

export async function fetchHistory(tokenId) {
  const records = await getReadContract().getHistory(tokenId);
  return records.map((r) => ({
    owner: r.owner,
    timestamp: Number(r.timestamp),
    priceWei: r.priceWei,
    kind: Number(r.kind),
  }));
}

export async function findTokenByPlot(city, plotId) {
  const id = await getReadContract().tokenOfPlot(normalizeCity(city), normalizePlotId(plotId));
  return Number(id);
}

export async function fetchProperties(ids) {
  return Promise.all(ids.map((id) => fetchProperty(id)));
}

/** Turn wallet / contract errors into a short message a person can read. */
export function readableError(err) {
  if (!err) return "Something went wrong";
  if (err.code === "ACTION_REJECTED" || err.code === 4001) return "Transaction rejected in wallet";
  const reason =
    err.reason ||
    err.revert?.args?.[0] ||
    err.info?.error?.data?.message ||
    err.info?.error?.message ||
    err.shortMessage ||
    err.message;
  if (/AccessControlUnauthorizedAccount/.test(String(reason)) || err.revert?.name === "AccessControlUnauthorizedAccount") {
    return "Only the registrar wallet can do this";
  }
  if (/insufficient funds/i.test(String(reason))) return "Not enough AVAX in wallet for this transaction";
  return String(reason).replace(/^execution reverted:?\s*/i, "").replace(/^Error:\s*/, "");
}
