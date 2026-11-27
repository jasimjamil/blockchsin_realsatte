// Registrar (land authority) dashboard: review applications and record approved
// properties on the Avalanche blockchain.
import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useWallet } from "../context/WalletContext";
import { explorerTx } from "../blockchain/config";
import { getReadContract, getWriteContract, readableError, shortAddress } from "../blockchain/contract";
import { useTx } from "../context/TxContext";
import { listApplications, saveOffchainProperty, updateApplication } from "../services/store";
import { placeholderImage } from "../services/propertyView";
import ReviewModal from "../components/Milkiyat/ReviewModal";
import { STORE_MODE } from "../services/store";
import { ChainNotice, ConnectPrompt, Loading } from "../components/Milkiyat/Notices";
import "../components/Milkiyat/milkiyat.css";

const TABS = ["pending", "approved", "rejected"];

const tokenUriFor = (app) => {
  const json = JSON.stringify({
    name: `Milkiyat Deed: ${app.plotId}, ${app.city}`,
    description: `Property title deed recorded on Avalanche by Milkiyat. ${app.location}, ${app.city}.`,
    attributes: [
      { trait_type: "City", value: app.city },
      { trait_type: "Plot", value: app.plotId },
      { trait_type: "Area (sq ft)", value: Number(app.areaSqft) },
      { trait_type: "Type", value: app.propertyType || "Property" },
    ],
  });
  return "data:application/json;base64," + btoa(unescape(encodeURIComponent(json)));
};

const registerInput = (app) => ({
  plotId: app.plotId,
  city: app.city,
  location: app.location,
  areaSqft: Number(app.areaSqft),
  docHash: app.docHash,
  uri: tokenUriFor(app),
});

const Registrar = () => {
  const wallet = useWallet();
  const runTx = useTx();
  const [apps, setApps] = useState(null);
  const [tab, setTab] = useState("pending");
  const [busyId, setBusyId] = useState("");
  const [reviewing, setReviewing] = useState(null);

  const load = useCallback(async () => {
    try {
      setApps(await listApplications());
    } catch (err) {
      toast.error("Could not load applications: " + readableError(err));
      setApps([]);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const tokenIdFrom = (receipt) => {
    const iface = getReadContract().interface;
    const event = receipt.logs
      .map((log) => {
        try {
          return iface.parseLog(log);
        } catch {
          return null;
        }
      })
      .find((e) => e && e.name === "PropertyRegistered");
    return Number(event.args.tokenId);
  };

  const approve = async (app) => {
    setBusyId(app.id);
    try {
      const receipt = await runTx({
        title: `Recording plot ${app.plotId} on Avalanche`,
        errorTitle: "Could not record the property",
        send: async () => getWriteContract(await wallet.getSigner()).registerProperty(app.ownerWallet, registerInput(app)),
        success: (r) => `Registered on Avalanche as Deed #${tokenIdFrom(r)}. This record can never be changed or deleted.`,
      });
      if (!receipt) return;
      const tokenId = tokenIdFrom(receipt);

      await saveOffchainProperty(tokenId, {
        title: `${app.propertyType || "Property"} in ${app.location}`,
        description: app.description || "",
        propertyType: app.propertyType || "",
        ownerName: app.ownerName || "",
        photoUrl: app.photoUrl || "",
        deedUrl: app.deedUrl || "",
        applicationId: app.id,
      });
      await updateApplication(app.id, { status: "approved", tokenId, txHash: receipt.hash });
      await load();
    } catch (err) {
      toast.error(readableError(err));
    } finally {
      setBusyId("");
    }
  };

  const reject = async (app) => {
    setBusyId(app.id);
    try {
      await updateApplication(app.id, { status: "rejected" });
      toast.info("Application rejected");
      await load();
    } catch (err) {
      toast.error(readableError(err));
    } finally {
      setBusyId("");
    }
  };

  // Demo helper: try to register an already-registered plot again.
  const duplicateTest = async (app) => {
    setBusyId(app.id);
    try {
      await runTx({
        title: `Fraud test: registering plot ${app.plotId} a second time`,
        errorTitle: "Blocked by smart contract",
        send: async () => getWriteContract(await wallet.getSigner()).registerProperty(app.ownerWallet, registerInput(app)),
        success: "Unexpected: the duplicate was accepted",
      });
    } finally {
      setBusyId("");
    }
  };

  const shown = (apps || []).filter((a) => a.status === tab);

  return (
    <div className="mk-page">
      <h1 className="mk-page-title">Registrar Dashboard</h1>
      <p className="mk-page-sub">
        Land authority view. Check each application's documents, then approve to record it permanently on Avalanche.
      </p>
      <ChainNotice />

      {!wallet.account ? (
        <ConnectPrompt text="Connect the registrar wallet (the wallet that deployed the contract)." />
      ) : (
        <>
          {!wallet.isRegistrar && (
            <div className="mk-alert mk-alert-warn">
              <i className="ri-lock-line" /> {shortAddress(wallet.account)} is not a registrar. You can look around,
              but the smart contract will reject approvals from this wallet.
            </div>
          )}

          <div className="mk-reg-stats">
            {TABS.map((t) => {
              const icons = { pending: "ri-time-line", approved: "ri-shield-check-line", rejected: "ri-close-circle-line" };
              const colors = { pending: "#ffc371", approved: "#4ee0a3", rejected: "#ff8293" };
              return (
                <button key={t} className={`mk-reg-stat ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
                  <i className={icons[t]} style={{ color: colors[t], fontSize: "1.3rem" }} />
                  <div className="num">{(apps || []).filter((a) => a.status === t).length}</div>
                  <div className="mk-muted">{t.charAt(0).toUpperCase() + t.slice(1)}</div>
                </button>
              );
            })}
          </div>
          <div className="d-flex justify-content-between align-items-center" style={{ marginBottom: 14 }}>
            <span className="mk-muted" style={{ fontSize: "0.85rem" }}>
              <i className="ri-database-2-line" />{" "}
              {STORE_MODE === "firebase" ? "Applications from the cloud database" : "Applications saved in this browser"}
            </span>
            <button className="mk-tab" onClick={load}>
              <i className="ri-refresh-line" /> Refresh
            </button>
          </div>

          {apps === null ? (
            <Loading text="Loading applications…" />
          ) : shown.length === 0 ? (
            <div className="mk-card mk-empty">
              <i className="ri-inbox-line mk-empty-icon" />
              <p className="mk-muted">No {tab} applications.</p>
            </div>
          ) : (
            shown.map((app, i) => (
              <div className="mk-card mk-app" key={app.id}>
                <img src={app.photoUrl || placeholderImage(i)} alt={app.plotId} />
                <div>
                  <h5 style={{ marginBottom: 4 }}>
                    {app.propertyType} · {app.location}, {app.city}{" "}
                    <span className={`mk-badge mk-badge-${app.status}`}>{app.status}</span>
                  </h5>
                  <dl className="mk-kv" style={{ marginTop: 10 }}>
                    <dt>Plot no.</dt>
                    <dd>
                      <strong>{app.plotId}</strong>
                    </dd>
                    <dt>Area</dt>
                    <dd>{Number(app.areaSqft).toLocaleString()} sq ft</dd>
                    <dt>Owner</dt>
                    <dd>
                      {app.ownerName} <span className="mk-mono mk-muted">({shortAddress(app.ownerWallet)})</span>
                    </dd>
                    <dt>Deed hash</dt>
                    <dd className="mk-mono">{app.docHash}</dd>
                    <dt>Reference</dt>
                    <dd className="mk-mono">{app.id}</dd>
                    {app.tokenId && (
                      <>
                        <dt>On-chain</dt>
                        <dd>
                          <Link to={`/asset/${app.tokenId}`}>Deed #{app.tokenId}</Link>
                          {explorerTx(app.txHash) && (
                            <>
                              {" · "}
                              <a href={explorerTx(app.txHash)} target="_blank" rel="noreferrer">
                                View transaction
                              </a>
                            </>
                          )}
                        </dd>
                      </>
                    )}
                  </dl>
                </div>
                <div className="mk-app-actions">
                  <button className="mk-btn mk-btn-primary" onClick={() => setReviewing(app)}>
                    <i className="ri-file-search-line" /> {app.status === "pending" ? "Review application" : "View deed"}
                  </button>
                  {app.status === "pending" && (
                    <>
                      <button className="mk-btn mk-btn-success" disabled={busyId === app.id} onClick={() => approve(app)}>
                        {busyId === app.id ? "Recording…" : (
                          <>
                            <i className="ri-check-line" /> Approve & record
                          </>
                        )}
                      </button>
                      <button className="mk-btn mk-btn-danger" disabled={busyId === app.id} onClick={() => reject(app)}>
                        <i className="ri-close-line" /> Reject
                      </button>
                    </>
                  )}
                  {app.status === "approved" && (
                    <button
                      className="mk-btn mk-btn-ghost"
                      disabled={busyId === app.id}
                      onClick={() => duplicateTest(app)}
                      title="Tries to register the same plot again to show the contract blocks it"
                    >
                      <i className="ri-spy-line" /> Fraud test: register again
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </>
      )}
      {reviewing && (
        <ReviewModal
          app={reviewing}
          busy={busyId === reviewing.id}
          onClose={() => setReviewing(null)}
          onApprove={async () => {
            const app = reviewing;
            setReviewing(null);
            await approve(app);
          }}
          onReject={async () => {
            const app = reviewing;
            setReviewing(null);
            await reject(app);
          }}
        />
      )}
    </div>
  );
};

export default Registrar;
