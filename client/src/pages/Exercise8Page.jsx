import { useState } from "react";
import PageHeader from "../components/PageHeader";
import ResultBox from "../components/ResultBox";
import TransactionInfo from "../components/TransactionInfo";
import { formatWeiToEther } from "../services/web3";
import { useContract } from "../hooks/useContract";
import { useTransaction } from "../hooks/useTransaction";

function Exercise8Page({ blockchain }) {
  const { contract, contractError } = useContract(blockchain, "Exercise8Payment");
  const tx = useTransaction(blockchain.refresh);
  const [paymentEth, setPaymentEth] = useState("0.1");
  const [withdrawEth, setWithdrawEth] = useState("0.05");
  const [result, setResult] = useState("");
  const [callError, setCallError] = useState("");

  async function showBalance() {
    setCallError("");
    try {
      const balanceWei = await contract.methods.getBalance().call();
      setResult(`${formatWeiToEther(blockchain.web3, balanceWei)} ETH`);
    } catch (error) {
      setCallError(error.message);
    }
  }

  return (
    <div className="page-stack">
      <PageHeader title="8. Payment contract" subtitle="Send ether to the contract and withdraw funds as the recipient." />
      <section className="panel split-panel">
        <form className="form-grid" onSubmit={(event) => {
          event.preventDefault();
          const value = blockchain.web3.utils.toWei(paymentEth, "ether");
          tx.run(() => contract.methods.receivePayment().send({ from: blockchain.account, value }));
        }}>
          <label>
            Payment amount ETH
            <input type="number" min="0" step="0.01" value={paymentEth} onChange={(event) => setPaymentEth(event.target.value)} />
          </label>
          <button type="submit" disabled={!contract || !blockchain.account || tx.loading}>
            receivePayment()
          </button>
        </form>

        <form className="form-grid" onSubmit={(event) => {
          event.preventDefault();
          const amount = blockchain.web3.utils.toWei(withdrawEth, "ether");
          tx.run(() => contract.methods.withdraw(amount).send({ from: blockchain.account }));
        }}>
          <label>
            Withdraw amount ETH
            <input type="number" min="0" step="0.01" value={withdrawEth} onChange={(event) => setWithdrawEth(event.target.value)} />
          </label>
          <button type="submit" disabled={!contract || !blockchain.account || tx.loading}>
            withdraw()
          </button>
        </form>

        <div className="actions-row">
          <button type="button" onClick={showBalance} disabled={!contract}>
            Contract balance
          </button>
        </div>

        {(callError || tx.error || contractError) && <p className="error-text">{callError || tx.error || contractError}</p>}
      </section>
      <ResultBox value={tx.loading ? "Sending transaction..." : result} />
      <TransactionInfo receipt={tx.transaction} />
    </div>
  );
}

export default Exercise8Page;
