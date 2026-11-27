import React from "react";
import { Link } from "react-router-dom";
import "./milkiyat.css";

/** Where an application is in the process: submitted → registrar review → on Avalanche. */
const ApplicationTimeline = ({ status, tokenId }) => {
  const steps = [
    { label: "Submitted", sub: "Documents and fingerprint saved" },
    {
      label: status === "rejected" ? "Rejected by registrar" : "Registrar review",
      sub: status === "pending" ? "Waiting for the land officer" : status === "rejected" ? "Papers did not match" : "Documents verified",
    },
    { label: "Recorded on Avalanche", sub: tokenId ? <Link to={`/asset/${tokenId}`}>Deed #{tokenId}</Link> : "Permanent, tamper-proof" },
  ];
  const reached = status === "approved" ? 3 : status === "rejected" ? 2 : 1;
  return (
    <ol className="mk-timeline-h">
      {steps.map((s, i) => {
        const state =
          i < reached ? (status === "rejected" && i === 1 ? "bad" : "done") : i === reached && status === "pending" ? "active" : "todo";
        return (
          <li key={i} className={`mk-th-${state}`}>
            <span className="mk-th-dot">
              {state === "done" ? <i className="ri-check-line" /> : state === "bad" ? <i className="ri-close-line" /> : i + 1}
            </span>
            <div>
              <strong>{s.label}</strong>
              <small>{s.sub}</small>
            </div>
          </li>
        );
      })}
    </ol>
  );
};

export default ApplicationTimeline;
