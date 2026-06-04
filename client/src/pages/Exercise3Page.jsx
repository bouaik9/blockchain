import { useState } from "react";
import PageHeader from "../components/PageHeader";
import ResultBox from "../components/ResultBox";
import TransactionInfo from "../components/TransactionInfo";
import { useContract } from "../hooks/useContract";
import { useTransaction } from "../hooks/useTransaction";

function Exercise3Page({ blockchain }) {
  const { contract, contractError } = useContract(blockchain, "GestionChaines");
  const tx = useTransaction(blockchain.refresh);
  const [message, setMessage] = useState("Bonjour");
  const [suffix, setSuffix] = useState(" Web3");
  const [left, setLeft] = useState("Smart");
  const [right, setRight] = useState(" Contract");
  const [compareWith, setCompareWith] = useState("Bonjour");
  const [result, setResult] = useState("");
  const [callError, setCallError] = useState("");

  async function call(action) {
    setCallError("");
    try {
      setResult(await action());
    } catch (error) {
      setCallError(error.message);
    }
  }

  return (
    <div className="page-stack">
      <PageHeader title="3. GestionChaines" subtitle="Set, read, concatenate, measure, and compare strings on-chain." />
      <section className="panel">
        <form className="form-grid" onSubmit={(event) => {
          event.preventDefault();
          tx.run(() => contract.methods.setMessage(message).send({ from: blockchain.account }));
        }}>
          <label>
            Message
            <input value={message} onChange={(event) => setMessage(event.target.value)} />
          </label>
          <button type="submit" disabled={!contract || !blockchain.account || tx.loading}>
            setMessage()
          </button>
        </form>

        <div className="actions-row">
          <button type="button" onClick={() => call(() => contract.methods.getMessage().call())} disabled={!contract}>getMessage()</button>
          <button type="button" onClick={() => call(() => contract.methods.longueur().call())} disabled={!contract}>longueur()</button>
        </div>

        <form className="form-grid" onSubmit={(event) => {
          event.preventDefault();
          call(() => contract.methods.concatener(suffix).call());
        }}>
          <label>
            Suffix
            <input value={suffix} onChange={(event) => setSuffix(event.target.value)} />
          </label>
          <button type="submit" disabled={!contract}>concatener()</button>
        </form>

        <form className="form-grid two-inputs" onSubmit={(event) => {
          event.preventDefault();
          call(() => contract.methods.concatenerAvec(left, right).call());
        }}>
          <label>
            First text
            <input value={left} onChange={(event) => setLeft(event.target.value)} />
          </label>
          <label>
            Second text
            <input value={right} onChange={(event) => setRight(event.target.value)} />
          </label>
          <button type="submit" disabled={!contract}>concatenerAvec()</button>
        </form>

        <form className="form-grid" onSubmit={(event) => {
          event.preventDefault();
          call(() => contract.methods.comparer(compareWith).call());
        }}>
          <label>
            Compare with
            <input value={compareWith} onChange={(event) => setCompareWith(event.target.value)} />
          </label>
          <button type="submit" disabled={!contract}>comparer()</button>
        </form>

        {(callError || tx.error || contractError) && <p className="error-text">{callError || tx.error || contractError}</p>}
      </section>
      <ResultBox value={tx.loading ? "Sending transaction..." : result} />
      <TransactionInfo receipt={tx.transaction} />
    </div>
  );
}

export default Exercise3Page;
