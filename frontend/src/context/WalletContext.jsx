import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { BrowserProvider, Wallet } from "ethers";
import { CHAIN, DEMO_AVAILABLE, DEMO_KEYS, IS_DEPLOYED } from "../blockchain/config";
import { getReadContract, getReadProvider } from "../blockchain/contract";

const WalletContext = createContext(null);

// Use the browser's main wallet (window.ethereum: MetaMask, or Core when it's the only/default wallet).
// window.avalanche is only a fallback, so having both Core and MetaMask installed doesn't hang on Core.
const getInjected = () => (typeof window !== "undefined" ? window.ethereum || window.avalanche : undefined);

const MODE_KEY = "milkiyat.mode"; // "owner" | "registrar" | "buyer" (demo) | "wallet" (MetaMask/Core)

const demoWallets = {};
const getDemoWallet = (role) => {
  if (!demoWallets[role]) demoWallets[role] = new Wallet(DEMO_KEYS[role], getReadProvider());
  return demoWallets[role];
};

const initialMode = () => {
  const saved = typeof localStorage !== "undefined" ? localStorage.getItem(MODE_KEY) : null;
  if (saved === "wallet") return "wallet";
  if (DEMO_AVAILABLE && saved && DEMO_KEYS[saved]) return saved;
  // First visit: no wallet installed → start in Demo Mode as Owner
  return DEMO_AVAILABLE && !getInjected() ? "owner" : "wallet";
};

export function WalletProvider({ children }) {
  const [mode, setMode] = useState(initialMode);
  const [injectedAccount, setInjectedAccount] = useState("");
  const [chainId, setChainId] = useState(null);
  const [isRegistrar, setIsRegistrar] = useState(false);
  const [connecting, setConnecting] = useState(false);

  const isDemo = mode !== "wallet";
  const demoRole = isDemo ? mode : null;
  const account = isDemo ? getDemoWallet(mode).address : injectedAccount;
  const hasWallet = isDemo || Boolean(getInjected());
  const onRightChain = isDemo || chainId === CHAIN.chainId;

  const selectMode = useCallback((next) => {
    localStorage.setItem(MODE_KEY, next);
    setMode(next);
  }, []);

  const refreshRole = useCallback(async (addr) => {
    if (!addr || !IS_DEPLOYED) return setIsRegistrar(false);
    try {
      setIsRegistrar(await getReadContract().isRegistrar(addr));
    } catch {
      setIsRegistrar(false);
    }
  }, []);

  const switchNetwork = useCallback(async () => {
    const eth = getInjected();
    if (!eth) return;
    try {
      await eth.request({ method: "wallet_switchEthereumChain", params: [{ chainId: CHAIN.hexChainId }] });
    } catch (err) {
      if (err.code === 4902 || /Unrecognized chain/i.test(err.message || "")) {
        await eth.request({
          method: "wallet_addEthereumChain",
          params: [
            {
              chainId: CHAIN.hexChainId,
              chainName: CHAIN.name,
              rpcUrls: [CHAIN.rpcUrl],
              nativeCurrency: CHAIN.currency,
              blockExplorerUrls: CHAIN.explorer ? [CHAIN.explorer] : [],
            },
          ],
        });
      } else {
        throw err;
      }
    }
  }, []);

  const connect = useCallback(async () => {
    const eth = getInjected();
    if (!eth) {
      // No wallet installed: use Demo Mode if available, otherwise point to Core.
      if (DEMO_AVAILABLE) return selectMode("owner");
      window.open("https://core.app/", "_blank", "noopener");
      return;
    }
    selectMode("wallet");
    setConnecting(true);
    try {
      const accounts = await eth.request({ method: "eth_requestAccounts" });
      setInjectedAccount(accounts[0] || "");
      const id = parseInt(await eth.request({ method: "eth_chainId" }), 16);
      setChainId(id);
      if (id !== CHAIN.chainId) await switchNetwork();
    } finally {
      setConnecting(false);
    }
  }, [switchNetwork, selectMode]);

  const getSigner = useCallback(async () => {
    if (isDemo) return getDemoWallet(mode);
    const eth = getInjected();
    if (!eth) throw new Error("Install Core Wallet or MetaMask, or switch to Demo Mode");
    const id = parseInt(await eth.request({ method: "eth_chainId" }), 16);
    if (id !== CHAIN.chainId) await switchNetwork();
    return new BrowserProvider(eth).getSigner();
  }, [isDemo, mode, switchNetwork]);

  // Restore an already-connected wallet and follow account / network changes.
  useEffect(() => {
    const eth = getInjected();
    if (!eth) return;
    eth.request({ method: "eth_accounts" }).then((a) => setInjectedAccount(a[0] || "")).catch(() => {});
    eth.request({ method: "eth_chainId" }).then((id) => setChainId(parseInt(id, 16))).catch(() => {});
    const onAccounts = (a) => setInjectedAccount(a[0] || "");
    const onChain = (id) => setChainId(parseInt(id, 16));
    eth.on?.("accountsChanged", onAccounts);
    eth.on?.("chainChanged", onChain);
    return () => {
      eth.removeListener?.("accountsChanged", onAccounts);
      eth.removeListener?.("chainChanged", onChain);
    };
  }, []);

  useEffect(() => {
    refreshRole(account);
  }, [account, refreshRole]);

  const value = useMemo(
    () => ({
      account,
      chainId,
      onRightChain,
      isRegistrar,
      hasWallet,
      connecting,
      connect,
      switchNetwork,
      getSigner,
      isDemo,
      demoRole,
      demoAvailable: DEMO_AVAILABLE,
      selectMode,
    }),
    [account, chainId, onRightChain, isRegistrar, hasWallet, connecting, connect, switchNetwork, getSigner, isDemo, demoRole, selectMode]
  );

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}

export const useWallet = () => useContext(WalletContext);
