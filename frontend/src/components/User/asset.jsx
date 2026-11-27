// My Properties: deeds owned by the connected wallet (from the blockchain)
// plus this wallet's applications that are still waiting for the registrar.
import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useWallet } from "../../context/WalletContext";
import { IS_DEPLOYED } from "../../blockchain/config";
import { getReadContract, readableError } from "../../blockchain/contract";
import { loadPropertyViews } from "../../services/propertyView";
import { listApplications } from "../../services/store";
import PropertyCard from "../Milkiyat/PropertyCard";
import ApplicationTimeline from "../Milkiyat/ApplicationTimeline";
import { ChainNotice, ConnectPrompt, Loading } from "../Milkiyat/Notices";
import "../Milkiyat/milkiyat.css";

const Assets = () => {
  const wallet = useWallet();
  const [owned, setOwned] = useState(null);
  const [apps, setApps] = useState([]);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    if (!wallet.account) return;
    setOwned(null);
    setError("");
    try {
      const allApps = await listApplications().catch(() => []);
      setApps(
        allApps.filter(
          (a) => a.ownerWallet?.toLowerCase() === wallet.account.toLowerCase() && a.status !== "approved"
        )
      );
      if (!IS_DEPLOYED) return setOwned([]);
      const ids = await getReadContract().propertiesOf(wallet.account);
      setOwned(await loadPropertyViews(ids.map(Number)));
    } catch (err) {
      setError(readableError(err));
      setOwned([]);
    }
  }, [wallet.account]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="mk-page">
      <h1 className="mk-page-title">My Properties</h1>
      <p className="mk-page-sub">Title deeds owned by your wallet, read live from the Avalanche blockchain.</p>
      <ChainNotice />

      {!wallet.account ? (
        <ConnectPrompt text="Connect your wallet to see your properties." />
      ) : (
        <>
          {apps.length > 0 && (
            <div className="mk-card" style={{ marginBottom: 26 }}>
              <h5>Applications</h5>
              {apps.map((a) => (
                <div key={a.id} style={{ padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                  <div style={{ marginBottom: 12 }}>
                    <strong>
                      {a.plotId}, {a.city}
                    </strong>{" "}
                    <span className="mk-muted">· {a.location} · {a.id}</span>
                  </div>
                  <ApplicationTimeline status={a.status} tokenId={a.tokenId} />
                </div>
              ))}
            </div>
          )}

          {error && <div className="mk-result mk-result-bad">{error}</div>}
          {owned === null ? (
            <Loading />
          ) : owned.length === 0 ? (
            <div className="mk-card mk-empty">
              <i className="ri-home-4-line mk-empty-icon" />
              <p className="mk-muted">This wallet doesn't own any registered property yet.</p>
              <Link className="mk-btn mk-btn-primary" to="/addasset">
                Register a property
              </Link>
            </div>
          ) : (
            <div className="mk-grid">
              {owned.map((p) => (
                <PropertyCard key={p.tokenId} property={p} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Assets;
