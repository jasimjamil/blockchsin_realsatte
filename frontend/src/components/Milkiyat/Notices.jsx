import React from "react";
import { CHAIN, IS_DEPLOYED } from "../../blockchain/config";
import { useWallet } from "../../context/WalletContext";
import "./milkiyat.css";

/** Shows setup problems (contract not deployed, wrong network) at the top of a page. */
export const ChainNotice = () => {
  const wallet = useWallet();
  if (!IS_DEPLOYED) {
    return (
      <div className="mk-alert mk-alert-warn">
        <i className="ri-error-warning-line" /> Smart contract address is not set for {CHAIN.name}. Deploy it with
        Remix and add the address to <code>frontend/src/blockchain/addresses.json</code> (see DEPLOY.md).
      </div>
    );
  }
  if (wallet.account && !wallet.onRightChain) {
    return (
      <div className="mk-alert mk-alert-warn">
        <i className="ri-error-warning-line" /> Your wallet is on the wrong network.{" "}
        <button className="mk-link-btn" onClick={() => wallet.switchNetwork()}>
          Switch to {CHAIN.name}
        </button>
      </div>
    );
  }
  return null;
};

export const ConnectPrompt = ({ text = "Connect your wallet to continue." }) => {
  const wallet = useWallet();
  return (
    <div className="mk-card mk-empty">
      <i className="ri-wallet-3-line mk-empty-icon" />
      <p>{text}</p>
      <button className="mk-btn mk-btn-primary" onClick={wallet.connect} disabled={wallet.connecting}>
        {wallet.hasWallet ? (wallet.connecting ? "Connecting…" : "Connect Wallet") : "Install Core Wallet"}
      </button>
    </div>
  );
};

export const Loading = ({ text = "Reading from Avalanche…" }) => (
  <div className="mk-loading">
    <span className="mk-spinner" /> {text}
  </div>
);
