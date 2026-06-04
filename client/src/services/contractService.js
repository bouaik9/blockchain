import Exercise1 from "../contracts/Exercise1.json";
import Exercise2 from "../contracts/Exercise2.json";
import GestionChaines from "../contracts/GestionChaines.json";
import Exercise4 from "../contracts/Exercise4.json";
import Exercise5 from "../contracts/Exercise5.json";
import Exercise6 from "../contracts/Exercise6.json";
import Rectangle from "../contracts/Rectangle.json";
import Exercise8Payment from "../contracts/Exercise8Payment.json";

const artifacts = {
  Exercise1,
  Exercise2,
  GestionChaines,
  Exercise4,
  Exercise5,
  Exercise6,
  Rectangle,
  Exercise8Payment,
};

export function getContract(web3, networkId, contractName) {
  const artifact = artifacts[contractName];
  const deployedNetwork = artifact?.networks?.[networkId];

  if (!artifact || !deployedNetwork) {
    throw new Error(
      `${contractName} is not deployed on network ${networkId}. Run truffle migrate, then restart the React app.`
    );
  }

  return new web3.eth.Contract(artifact.abi, deployedNetwork.address);
}

export async function sendTransaction(action, onReceipt) {
  const receipt = await action;
  onReceipt?.(receipt);
  return receipt;
}
