import React from "react";
import { explorerAddress } from "../../blockchain/config";
import { formatAvax, formatDate, KIND_LABELS, shortAddress } from "../../blockchain/contract";
import "./milkiyat.css";

/** Chain of title: every owner the property has had, oldest first. */
const OwnershipHistory = ({ history }) => (
  <ul className="mk-timeline">
    {history.map((h, i) => (
      <li key={i} className={i === history.length - 1 ? "mk-current" : ""}>
        <strong>{KIND_LABELS[h.kind] || "Transfer"}</strong>
        {i === history.length - 1 && <span className="mk-badge mk-badge-approved" style={{ marginLeft: 8 }}>Current owner</span>}
        <div className="mk-mono">
          {explorerAddress(h.owner) ? (
            <a href={explorerAddress(h.owner)} target="_blank" rel="noreferrer" title={h.owner}>
              {shortAddress(h.owner)}
            </a>
          ) : (
            <span title={h.owner}>{shortAddress(h.owner)}</span>
          )}
        </div>
        <div className="mk-muted">
          {formatDate(h.timestamp)}
          {h.priceWei > 0n && <> · {formatAvax(h.priceWei)} AVAX</>}
        </div>
      </li>
    ))}
  </ul>
);

export default OwnershipHistory;
