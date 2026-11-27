import React, { useEffect, useState } from "react";
import { shortAddress } from "../../blockchain/contract";
import { openFile } from "../../utils/openFile";
import "./milkiyat.css";

const CHECKS = [
  "Plot number and area match the registry document",
  "Owner name matches the person on the deed",
  "Document looks genuine (stamp, signatures, registry no.)",
  "No dispute or court case on this plot",
];

/** Registrar's review screen: deed preview on the left, checklist and decision on the right. */
const ReviewModal = ({ app, busy, onApprove, onReject, onClose }) => {
  const [previewUrl, setPreviewUrl] = useState("");
  const [checked, setChecked] = useState(CHECKS.map(() => false));

  // Data URLs can't be shown in an iframe in Chrome, so turn them into a blob URL.
  useEffect(() => {
    let url = "";
    if (!app.deedUrl) return undefined;
    if (app.deedUrl.startsWith("data:")) {
      fetch(app.deedUrl)
        .then((r) => r.blob())
        .then((b) => {
          url = URL.createObjectURL(b);
          setPreviewUrl(url);
        })
        .catch(() => setPreviewUrl(""));
    } else {
      setPreviewUrl(app.deedUrl);
    }
    return () => url && URL.revokeObjectURL(url);
  }, [app.deedUrl]);

  const allChecked = checked.every(Boolean);
  const isPdf = (app.deedName || "").toLowerCase().endsWith(".pdf") || (app.deedUrl || "").startsWith("data:application/pdf");

  return (
    <div className="mk-txmodal-overlay" role="dialog" aria-modal="true">
      <div className="mk-review">
        <div className="mk-review-head">
          <div>
            <span className="mk-label">Application {app.id}</span>
            <h4 style={{ margin: 0 }}>
              Review: Plot {app.plotId}, {app.city}
            </h4>
          </div>
          <button className="mk-icon-btn" onClick={onClose} aria-label="Close">
            <i className="ri-close-line" />
          </button>
        </div>

        <div className="mk-review-body">
          <div className="mk-review-doc">
            {previewUrl ? (
              isPdf ? (
                <iframe title="Deed preview" src={previewUrl} />
              ) : (
                <img src={previewUrl} alt="Deed" />
              )
            ) : (
              <div className="mk-empty">
                <i className="ri-file-forbid-line mk-empty-icon" />
                <p className="mk-muted">No preview available. The deed fingerprint is still recorded.</p>
              </div>
            )}
            {previewUrl && (
              <button className="mk-link-btn" style={{ marginTop: 8 }} onClick={() => openFile(app.deedUrl)}>
                <i className="ri-external-link-line" /> Open the deed in a new tab
              </button>
            )}
          </div>

          <div className="mk-review-side">
            <h6 className="mk-label">Submitted details</h6>
            <dl className="mk-kv" style={{ gridTemplateColumns: "110px 1fr", marginBottom: 16 }}>
              <dt>Owner</dt>
              <dd>{app.ownerName}</dd>
              <dt>Wallet</dt>
              <dd className="mk-mono">{shortAddress(app.ownerWallet)}</dd>
              <dt>Plot no.</dt>
              <dd>
                <strong>{app.plotId}</strong>
              </dd>
              <dt>Location</dt>
              <dd>
                {app.location}, {app.city}
              </dd>
              <dt>Area</dt>
              <dd>{Number(app.areaSqft).toLocaleString()} sq ft</dd>
              <dt>Type</dt>
              <dd>{app.propertyType}</dd>
              <dt>Fingerprint</dt>
              <dd className="mk-mono" style={{ fontSize: "0.72rem" }}>{app.docHash}</dd>
            </dl>

            {app.status === "pending" ? (
              <>
                <h6 className="mk-label">Officer checklist</h6>
                <div className="mk-checklist">
                  {CHECKS.map((c, i) => (
                    <label key={c}>
                      <input
                        type="checkbox"
                        checked={checked[i]}
                        onChange={() => setChecked(checked.map((v, j) => (j === i ? !v : v)))}
                      />
                      <span>{c}</span>
                    </label>
                  ))}
                </div>
                <button
                  className="mk-btn mk-btn-ghost"
                  style={{ fontSize: "0.8rem", padding: "4px 12px", marginBottom: 14 }}
                  onClick={() => setChecked(CHECKS.map(() => true))}
                >
                  Tick all
                </button>
                <div style={{ display: "flex", gap: 10 }}>
                  <button className="mk-btn mk-btn-success" style={{ flex: 1 }} disabled={busy || !allChecked} onClick={onApprove}>
                    <i className="ri-check-line" /> Approve & record
                  </button>
                  <button className="mk-btn mk-btn-danger" disabled={busy} onClick={onReject}>
                    <i className="ri-close-line" /> Reject
                  </button>
                </div>
                {!allChecked && <p className="mk-hint">Tick every check before approving.</p>}
              </>
            ) : (
              <div className={`mk-result ${app.status === "approved" ? "mk-result-ok" : "mk-result-bad"}`}>
                {app.status === "approved" ? `Approved · Deed #${app.tokenId}` : "Rejected"}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewModal;
