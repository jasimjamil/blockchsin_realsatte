// Registrar (land authority) dashboard: review applications and record approved
// properties on the Avalanche blockchain.
import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useWallet } from "../context/WalletContext";
import { explorerTx } from "../blockchain/config";
import { getWriteContract, readableError, shortAddress } from "../blockchain/contract";
import { listApplications, saveOffchainProperty, updateApplication } from "../services/store";
import { placeholderImage } from "../services/propertyView";
import { openFile } from "../utils/openFile";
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
  const [apps, setApps] = useState(null);
  const [tab, setTab] = useState("pending");
  const [busyId, setBusyId] = useState("");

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

  const approve = async (app) => {
    setBusyId(app.id);
    try {
      const contract = getWriteContract(await wallet.getSigner());
      const tx = await contract.registerProperty(app.ownerWallet, registerInput(app));
      toast.info("Transaction sent. Waiting for Avalanche to confirm…");
      const receipt = await tx.wait();
      const event = receipt.logs
        .map((log) => {
          try {
            return contract.interface.parseLog(log);
          } catch {
            return null;
          }
        })
        .find((e) => e && e.name === "PropertyRegistered");
      const tokenId = Number(event.args.tokenId);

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
      toast.success(`Registered on Avalanche as Deed #${tokenId}`);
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
      const contract = getWriteContract(await wallet.getSigner());
      const tx = await contract.registerProperty(app.ownerWallet, registerInput(app));
      await tx.wait();
      toast.warn("Unexpected: the duplicate was accepted");
    } catch (err) {
      toast.error(`Blocked by smart contract: ${readableError(err)}`);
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

          <div className="mk-tabs">
            {TABS.map((t) => (
              <button key={t} className={`mk-tab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
                {t.charAt(0).toUpperCase() + t.slice(1)} ({(apps || []).filter((a) => a.status === t).length})
              </button>
            ))}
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
                  {app.deedUrl && (
                    <button className="mk-btn mk-btn-ghost" onClick={() => openFile(app.deedUrl)}>
                      <i className="ri-file-text-line" /> View deed
                    </button>
                  )}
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
    </div>
  );
};

export default Registrar;
