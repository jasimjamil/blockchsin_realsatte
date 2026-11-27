import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { BrowserProvider } from "ethers";
import { CHAIN, IS_DEPLOYED } from "../blockchain/config";
import { getReadContract } from "../blockchain/contract";

const WalletContext = createContext(null);

// Use the browser's main wallet (window.ethereum: MetaMask, or Core when it's the only/default wallet).
// window.avalanche is only a fallback, so having both Core and MetaMask installed doesn't hang on Core.
const getInjected = () => (typeof window !== "undefined" ? window.ethereum || window.avalanche : undefined);

export function WalletProvider({ children }) {
  const [account, setAccount] = useState("");
  const [chainId, setChainId] = useState(null);
  const [isRegistrar, setIsRegistrar] = useState(false);
  const [connecting, setConnecting] = useState(false);

  const hasWallet = Boolean(getInjected());
  const onRightChain = chainId === CHAIN.chainId;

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
      window.open("https://core.app/", "_blank", "noopener");
      return;
    }
    setConnecting(true);
    try {
      const accounts = await eth.request({ method: "eth_requestAccounts" });
      setAccount(accounts[0] || "");
      const id = parseInt(await eth.request({ method: "eth_chainId" }), 16);
      setChainId(id);
      if (id !== CHAIN.chainId) await switchNetwork();
    } finally {
      setConnecting(false);
    }
  }, [switchNetwork]);

  const getSigner = useCallback(async () => {
    const eth = getInjected();
    if (!eth) throw new Error("Install Core Wallet to continue");
    const id = parseInt(await eth.request({ method: "eth_chainId" }), 16);
    if (id !== CHAIN.chainId) await switchNetwork();
    return new BrowserProvider(eth).getSigner();
  }, [switchNetwork]);

  // Restore an already-connected wallet and follow account / network changes.
  useEffect(() => {
    const eth = getInjected();
    if (!eth) return;
    eth.request({ method: "eth_accounts" }).then((a) => setAccount(a[0] || "")).catch(() => {});
    eth.request({ method: "eth_chainId" }).then((id) => setChainId(parseInt(id, 16))).catch(() => {});
    const onAccounts = (a) => setAccount(a[0] || "");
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
    () => ({ account, chainId, onRightChain, isRegistrar, hasWallet, connecting, connect, switchNetwork, getSigner }),
    [account, chainId, onRightChain, isRegistrar, hasWallet, connecting, connect, switchNetwork, getSigner]
  );

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}

export const useWallet = () => useContext(WalletContext);
