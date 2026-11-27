import { fetchHistory, fetchProperty, getReadContract } from "../blockchain/contract";

/**
 * Latest ownership events across the registry, newest first.
 * Built from each property's on-chain history (no event-log queries needed).
 */
export async function loadRecentActivity({ maxProperties = 20, limit = 8 } = {}) {
  const total = Number(await getReadContract().totalProperties());
  const ids = Array.from({ length: Math.min(total, maxProperties) }, (_, i) => total - i);
  const rows = await Promise.all(
    ids.map(async (id) => {
      const [property, history] = await Promise.all([fetchProperty(id), fetchHistory(id)]);
      return history.map((h, i) => ({ ...h, tokenId: id, property, from: i > 0 ? history[i - 1].owner : null }));
    })
  );
  return rows
    .flat()
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, limit);
}
