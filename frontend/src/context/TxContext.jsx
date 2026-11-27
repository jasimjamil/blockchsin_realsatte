import React, { createContext, useCallback, useContext, useState } from "react";
import { explorerTx } from "../blockchain/config";
import { readableError } from "../blockchain/contract";
import "../components/Milkiyat/milkiyat.css";

const TxContext = createContext(null);

const STEPS = [
  { key: "wallet", label: "Confirm in your wallet" },
  { key: "chain", label: "Recording on Avalanche" },
  { key: "done", label: "Done" },
];

/**
 * Shows a progress modal for blockchain transactions:
 * confirm in wallet → recording on Avalanche → done (with explorer link) / error.
 */
export function TxProvider({ children }) {
  const [state, setState] = useState(null);

  const runTx = useCallback(async ({ title, send, success, errorTitle = "Transaction failed" }) => {
    setState({ title, step: "wallet" });
    try {
      const tx = await send();
      setState((s) => ({ ...s, step: "chain", hash: tx.hash }));
      const receipt = await tx.wait();
      const message = typeof success === "function" ? success(receipt) : success;
      setState((s) => ({ ...s, step: "done", hash: receipt.hash, message }));
      return receipt;
    } catch (err) {
      setState((s) => ({ ...s, step: "error", errorTitle, error: readableError(err) }));
      return null;
    }
  }, []);

  return (
    <TxContext.Provider value={runTx}>
      {children}
      {state && <TxModal state={state} onClose={() => setState(null)} />}
    </TxContext.Provider>
  );
}

export const useTx = () => useContext(TxContext);

function TxModal({ state, onClose }) {
  const { title, step, hash, message, error, errorTitle } = state;
  const order = STEPS.map((s) => s.key);
  const current = step === "error" ? -1 : order.indexOf(step);
  const finished = step === "done" || step === "error";
  const link = explorerTx(hash);

  return (
    <div className="mk-txmodal-overlay" role="dialog" aria-modal="true">
      <div className="mk-txmodal">
        <h4 style={{ marginBottom: 18 }}>{title}</h4>

        {step === "error" ? (
          <div className="mk-result mk-result-bad" style={{ marginTop: 0 }}>
            <i className="ri-shield-cross-fill" />
            <div>
              <strong>{errorTitle}</strong>
              <div>{error}</div>
            </div>
          </div>
        ) : (
          <ul className="mk-steps">
            {STEPS.map((s, i) => {
              const status = i < current || step === "done" ? "done" : i === current ? "active" : "todo";
              return (
                <li key={s.key} className={`mk-step mk-step-${status}`}>
                  <span className="mk-step-icon">
                    {status === "done" ? <i className="ri-check-line" /> : status === "active" ? <span className="mk-spinner" /> : i + 1}
                  </span>
                  <span>
                    {s.label}
                    {s.key === "chain" && status === "active" && (
                      <span className="mk-muted" style={{ display: "block", fontSize: "0.8rem" }}>
                        Usually a few seconds on Avalanche
                      </span>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        )}

        {step === "done" && message && (
          <div className="mk-result mk-result-ok">
            <i className="ri-checkbox-circle-fill" />
            <div>{message}</div>
          </div>
        )}

        <div style={{ display: "flex", gap: 10, marginTop: 20, flexWrap: "wrap" }}>
          {link && (
            <a className="mk-btn mk-btn-ghost" href={link} target="_blank" rel="noreferrer">
              <i className="ri-external-link-line" /> View on explorer
            </a>
          )}
          {finished && (
            <button className="mk-btn mk-btn-primary" onClick={onClose} style={{ marginLeft: "auto" }}>
              Close
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
