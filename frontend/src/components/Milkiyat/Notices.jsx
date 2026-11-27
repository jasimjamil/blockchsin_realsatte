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
  if (!wallet.hasWallet) return <InstallWalletHelp text={text} />;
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

/** Shown when no wallet extension is installed in the browser. */
export const InstallWalletHelp = ({ text }) => (
  <div className="mk-card" style={{ maxWidth: 720, margin: "0 auto" }}>
    <div className="mk-empty" style={{ paddingBottom: 10 }}>
      <i className="ri-wallet-3-line mk-empty-icon" />
      <p>{text}</p>
    </div>
    <h5>You need a crypto wallet first</h5>
    <p className="mk-muted">
      A wallet is your identity on the blockchain. Your property is registered to your wallet address, and you
      approve every action (register, sell, buy) with it, like a signature. Core is Avalanche's official wallet.
    </p>
    <ol className="mk-muted" style={{ lineHeight: 1.9 }}>
      <li>
        Open{" "}
        <a href="https://core.app/" target="_blank" rel="noreferrer">
          core.app
        </a>{" "}
        and click <strong>Download</strong>, then <strong>Add to Chrome</strong> (browser extension).
      </li>
      <li>Create a new wallet and keep the 12-word recovery phrase private. Never share it with anyone.</li>
      <li>
        In Core: Settings, Advanced, turn on <strong>Testnet Mode</strong> (Avalanche Fuji).
      </li>
      <li>
        Get free test AVAX from the{" "}
        <a href="https://build.avax.network/console/primary-network/faucet" target="_blank" rel="noreferrer">
          Fuji faucet
        </a>
        .
      </li>
      <li>Come back here and refresh the page.</li>
    </ol>
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <a className="mk-btn mk-btn-primary" href="https://core.app/" target="_blank" rel="noreferrer">
        <i className="ri-download-2-line" /> Get Core Wallet
      </a>
      <button className="mk-btn mk-btn-ghost" onClick={() => window.location.reload()}>
        <i className="ri-refresh-line" /> I installed it, refresh
      </button>
    </div>
    <p className="mk-hint" style={{ marginTop: 12 }}>MetaMask also works if you already have it.</p>
  </div>
);

export const Loading = ({ text = "Reading from Avalanche…" }) => (
  <div className="mk-loading">
    <span className="mk-spinner" /> {text}
  </div>
);
