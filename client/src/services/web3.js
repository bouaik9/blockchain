import Web3 from "web3";

const GANACHE_URL = "http://127.0.0.1:7545";

export async function createWeb3() {
  if (window.ethereum) {
    const web3 = new Web3(window.ethereum);
    await window.ethereum.request({ method: "eth_requestAccounts" });
    return web3;
  }

  if (window.web3) {
    return new Web3(window.web3.currentProvider);
  }

  return new Web3(new Web3.providers.HttpProvider(GANACHE_URL));
}

export function formatWeiToEther(web3, value) {
  if (!web3 || value === undefined || value === null) {
    return "0";
  }

  return web3.utils.fromWei(value.toString(), "ether");
}
