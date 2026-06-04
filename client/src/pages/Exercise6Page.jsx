import { useState } from "react";
import PageHeader from "../components/PageHeader";
import ResultBox from "../components/ResultBox";
import TransactionInfo from "../components/TransactionInfo";
import { useContract } from "../hooks/useContract";
import { useTransaction } from "../hooks/useTransaction";

function Exercise6Page({ blockchain }) {
  const { contract, contractError } = useContract(blockchain, "Exercise6");
  const tx = useTransaction(blockchain.refresh);
  const [newNumber, setNewNumber] = useState("8");
  const [index, setIndex] = useState("0");
  const [result, setResult] = useState("");
  const [callError, setCallError] = useState("");

  async function call(action) {
    setCallError("");
    try {
      const value = await action();
      setResult(Array.isArray(value) ? value.join(", ") : value.toString());
    } catch (error) {
      setCallError(error.message);
    }
  }

  return (
    <div className="page-stack">
      <PageHeader title="6. Dynamic array" subtitle="Add uint values, read by index, display the array, and calculate the sum." />
      <section className="panel">
        <form className="form-grid" onSubmit={(event) => {
          event.preventDefault();
          tx.run(() => contract.methods.ajouterNombre(newNumber).send({ from: blockchain.account }));
        }}>
          <label>
            New number
            <input type="number" min="0" value={newNumber} onChange={(event) => setNewNumber(event.target.value)} />
          </label>
          <button type="submit" disabled={!contract || !blockchain.account || tx.loading}>
            ajouterNombre()
          </button>
        </form>

        <form className="form-grid" onSubmit={(event) => {
          event.preventDefault();
          call(() => contract.methods.getElement(index).call());
        }}>
          <label>
            Index
            <input type="number" min="0" value={index} onChange={(event) => setIndex(event.target.value)} />
          </label>
          <button type="submit" disabled={!contract}>getElement()</button>
        </form>

        <div className="actions-row">
          <button type="button" onClick={() => call(() => contract.methods.afficheTableau().call())} disabled={!contract}>
            afficheTableau()
          </button>
          <button type="button" onClick={() => call(() => contract.methods.calculerSomme().call())} disabled={!contract}>
            calculerSomme()
          </button>
        </div>

        {(callError || tx.error || contractError) && <p className="error-text">{callError || tx.error || contractError}</p>}
      </section>
      <ResultBox value={tx.loading ? "Sending transaction..." : result} />
      <TransactionInfo receipt={tx.transaction} />
    </div>
  );
}

export default Exercise6Page;
