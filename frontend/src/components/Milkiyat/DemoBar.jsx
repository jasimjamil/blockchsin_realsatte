import React from "react";
import { DEMO_ROLES } from "../../blockchain/config";
import { shortAddress } from "../../blockchain/contract";
import { useWallet } from "../../context/WalletContext";
import "./milkiyat.css";

const NEXT_STEP = {
  owner: "Register a property, then switch to Registrar to approve it.",
  registrar: "Open the deed, check it, then Approve to record it on Avalanche.",
  buyer: "Pick a listed property in the Market and buy it with escrow.",
};

/** Thin bar under the header while Demo Mode is active. */
const DemoBar = () => {
  const wallet = useWallet();
  if (!wallet.isDemo) return null;
  const role = DEMO_ROLES.find((r) => r.id === wallet.demoRole);
  return (
    <div className="mk-demobar">
      <span className="mk-demobar-chip">
        <i className="ri-flask-line" /> Demo Mode
      </span>
      <span>
        You are the <strong>{role.label}</strong> <span className="mk-mono">({shortAddress(wallet.account)})</span>.{" "}
        {NEXT_STEP[wallet.demoRole]}
      </span>
      <span className="mk-demobar-switch">
        Switch role:
        {DEMO_ROLES.map((r) => (
          <button
            key={r.id}
            className={wallet.demoRole === r.id ? "active" : ""}
            onClick={() => wallet.selectMode(r.id)}
          >
            {r.label}
          </button>
        ))}
      </span>
    </div>
  );
};

export default DemoBar;
