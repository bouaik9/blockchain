import { useCallback, useEffect, useRef, useState } from "react";
import { createWeb3, formatWeiToEther } from "../services/web3";

const emptyState = {
  web3: null,
  account: "",
  networkId: "",
  latestBlock: "",
  balance: "",
  loading: true,
  error: "",
};

export function useBlockchain() {
  const [state, setState] = useState(emptyState);
  const web3Ref = useRef(null);

  const refresh = useCallback(async (existingWeb3) => {
    const web3 = existingWeb3 || web3Ref.current;
    if (!web3) return;

    web3Ref.current = web3;

    const [accounts, networkId, latestBlock] = await Promise.all([
      web3.eth.getAccounts(),
      web3.eth.net.getId(),
      web3.eth.getBlockNumber(),
    ]);

    const account = accounts[0] || "";
    const rawBalance = account ? await web3.eth.getBalance(account) : "0";

    setState((current) => ({
      ...current,
      web3,
      account,
      networkId: networkId.toString(),
      latestBlock: latestBlock.toString(),
      balance: formatWeiToEther(web3, rawBalance),
      loading: false,
      error: "",
    }));
  }, []);

  useEffect(() => {
    let mounted = true;

    async function boot() {
      try {
        const web3 = await createWeb3();
        if (!mounted) return;
        await refresh(web3);
      } catch (error) {
        if (!mounted) return;
        setState((current) => ({
          ...current,
          loading: false,
          error: error.message,
        }));
      }
    }

    boot();

    return () => {
      mounted = false;
    };
  }, [refresh]);

  useEffect(() => {
    if (!window.ethereum) return undefined;

    const handleWalletChange = () => refresh();
    window.ethereum.on("accountsChanged", handleWalletChange);
    window.ethereum.on("chainChanged", handleWalletChange);

    return () => {
      window.ethereum.removeListener("accountsChanged", handleWalletChange);
      window.ethereum.removeListener("chainChanged", handleWalletChange);
    };
  }, [refresh]);

  return {
    ...state,
    refresh,
  };
}
