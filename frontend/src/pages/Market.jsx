// Marketplace: properties whose owners listed them for sale on-chain.
import React, { useEffect, useMemo, useState } from "react";
import { IS_DEPLOYED } from "../blockchain/config";
import { getReadContract, readableError } from "../blockchain/contract";
import { loadPropertyViews } from "../services/propertyView";
import PropertyCard from "../components/Milkiyat/PropertyCard";
import { ChainNotice, Loading } from "../components/Milkiyat/Notices";
import "../components/Milkiyat/milkiyat.css";

const Market = () => {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    if (!IS_DEPLOYED) return setItems([]);
    setItems(null);
    (async () => {
      try {
        const c = getReadContract();
        let ids;
        if (showAll) {
          const total = Number(await c.totalProperties());
          ids = Array.from({ length: total }, (_, i) => i + 1);
        } else {
          ids = (await c.listedProperties()).map(Number);
        }
        setItems((await loadPropertyViews(ids)).reverse());
      } catch (err) {
        setError(readableError(err));
        setItems([]);
      }
    })();
  }, [showAll]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q || !items) return items;
    return items.filter((p) =>
      [p.title, p.city, p.location, p.plotId].some((v) => String(v).toLowerCase().includes(q))
    );
  }, [items, search]);

  return (
    <div className="mk-page">
      <h1 className="mk-page-title">Marketplace</h1>
      <p className="mk-page-sub">
        Every property here is verified on-chain. Pay with AVAX and the deed moves to you in the same transaction.
      </p>
      <ChainNotice />

      <div className="mk-tabs" style={{ alignItems: "center" }}>
        <button className={`mk-tab ${!showAll ? "active" : ""}`} onClick={() => setShowAll(false)}>
          For sale
        </button>
        <button className={`mk-tab ${showAll ? "active" : ""}`} onClick={() => setShowAll(true)}>
          All registered
        </button>
        <div className="mk-field" style={{ flex: 1, minWidth: 220 }}>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search city, society or plot no." />
        </div>
      </div>

      {error && <div className="mk-result mk-result-bad">{error}</div>}
      {filtered === null ? (
        <Loading />
      ) : filtered.length === 0 ? (
        <div className="mk-card mk-empty">
          <i className="ri-store-2-line mk-empty-icon" />
          <p className="mk-muted">{showAll ? "No properties registered yet." : "No properties listed for sale right now."}</p>
        </div>
      ) : (
        <div className="mk-grid">
          {filtered.map((p) => (
            <PropertyCard key={p.tokenId} property={p} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Market;
