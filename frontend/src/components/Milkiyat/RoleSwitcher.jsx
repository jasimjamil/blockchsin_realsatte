import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CHAIN, DEMO_ROLES } from "../../blockchain/config";
import { shortAddress } from "../../blockchain/contract";
import { useWallet } from "../../context/WalletContext";
import "./milkiyat.css";

/** Header control: pick a demo role (no wallet needed) or use your own wallet. */
const RoleSwitcher = () => {
  const wallet = useWallet();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const current = DEMO_ROLES.find((r) => r.id === wallet.demoRole);

  const label = wallet.isDemo
    ? current.label
    : !wallet.hasWallet
    ? "Connect"
    : !wallet.account
    ? wallet.connecting
      ? "Connecting…"
      : "Connect Wallet"
    : !wallet.onRightChain
    ? "Switch to Fuji"
    : shortAddress(wallet.account);

  const pickRole = (id) => {
    wallet.selectMode(id);
    setOpen(false);
    if (id === "registrar") navigate("/registrar");
    if (id === "owner") navigate("/addasset");
    if (id === "buyer") navigate("/market");
  };

  const useOwnWallet = async () => {
    setOpen(false);
    try {
      await wallet.connect();
    } catch {
      /* user closed the wallet popup */
    }
  };

  // Without Demo Mode, keep the simple connect button behaviour.
  if (!wallet.demoAvailable) {
    const onClick = () => {
      if (wallet.account && !wallet.onRightChain) return wallet.switchNetwork();
      if (!wallet.account) return wallet.connect();
    };
    return (
      <button className="btn d-flex align-items-center gap-2" onClick={onClick} title={`${wallet.account || ""} ${CHAIN.name}`}>
        <i className="ri-wallet-line"></i>
        <span style={{ color: "#fff" }}>{label}</span>
        {wallet.isRegistrar && wallet.onRightChain && (
          <span className="mk-badge mk-badge-approved wallet-role" style={{ marginLeft: 4 }}>Registrar</span>
        )}
      </button>
    );
  }

  return (
    <div className="mk-role" ref={ref}>
      <button className={`btn d-flex align-items-center gap-2 ${wallet.isDemo ? "mk-role-demo" : ""}`} onClick={() => setOpen(!open)}>
        <i className={wallet.isDemo ? current.icon : "ri-wallet-line"}></i>
        <span style={{ color: "#fff" }}>
          {wallet.isDemo && <span className="mk-role-tag">DEMO</span>}
          {label}
        </span>
        <i className={`ri-arrow-down-s-line ${open ? "mk-rot" : ""}`} />
      </button>

      {open && (
        <div className="mk-role-menu">
          <div className="mk-role-title">Try as (no wallet needed)</div>
          {DEMO_ROLES.map((r) => (
            <button key={r.id} className={`mk-role-item ${wallet.demoRole === r.id ? "active" : ""}`} onClick={() => pickRole(r.id)}>
              <i className={r.icon} />
              <span>
                <strong>{r.label}</strong>
                <small>{r.hint}</small>
              </span>
              {wallet.demoRole === r.id && <i className="ri-check-line mk-role-check" />}
            </button>
          ))}
          <div className="mk-role-divider" />
          <button className={`mk-role-item ${!wallet.isDemo ? "active" : ""}`} onClick={useOwnWallet}>
            <i className="ri-wallet-3-line" />
            <span>
              <strong>My own wallet</strong>
              <small>{!wallet.isDemo && wallet.account ? shortAddress(wallet.account) : "MetaMask or Core Wallet"}</small>
            </span>
            {!wallet.isDemo && <i className="ri-check-line mk-role-check" />}
          </button>
        </div>
      )}
    </div>
  );
};

export default RoleSwitcher;
