import { useMemo } from "react";
import { getContract } from "../services/contractService";

export function useContract(blockchain, contractName) {
  return useMemo(() => {
    if (!blockchain.web3 || !blockchain.networkId) {
      return { contract: null, contractError: "" };
    }

    try {
      return {
        contract: getContract(blockchain.web3, blockchain.networkId, contractName),
        contractError: "",
      };
    } catch (error) {
      return {
        contract: null,
        contractError: error.message,
      };
    }
  }, [blockchain.web3, blockchain.networkId, contractName]);
}
