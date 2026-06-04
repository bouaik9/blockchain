import { useState } from "react";
import PageHeader from "../components/PageHeader";
import ResultBox from "../components/ResultBox";
import TransactionInfo from "../components/TransactionInfo";
import { useContract } from "../hooks/useContract";
import { useTransaction } from "../hooks/useTransaction";

function Exercise7Page({ blockchain }) {
  const { contract, contractError } = useContract(blockchain, "Rectangle");
  const tx = useTransaction(blockchain.refresh);
  const [x, setX] = useState("2");
  const [y, setY] = useState("3");
  const [result, setResult] = useState("");
  const [callError, setCallError] = useState("");

  async function call(action, formatter = (value) => value.toString()) {
    setCallError("");
    try {
      setResult(formatter(await action()));
    } catch (error) {
      setCallError(error.message);
    }
  }

  return (
    <div className="page-stack">
      <PageHeader title="7. OOP Rectangle" subtitle="Interact with a Rectangle contract inheriting from abstract Forme." />
      <section className="panel">
        <form className="form-grid two-inputs" onSubmit={(event) => {
          event.preventDefault();
          tx.run(() => contract.methods.deplacerForme(x, y).send({ from: blockchain.account }));
        }}>
          <label>
            X
            <input type="number" value={x} onChange={(event) => setX(event.target.value)} />
          </label>
          <label>
            Y
            <input type="number" value={y} onChange={(event) => setY(event.target.value)} />
          </label>
          <button type="submit" disabled={!contract || !blockchain.account || tx.loading}>
            deplacerForme()
          </button>
        </form>

        <div className="actions-row">
          <button
            type="button"
            onClick={() => call(() => contract.methods.afficheXY().call(), (xy) => `x = ${xy[0]}, y = ${xy[1]}`)}
            disabled={!contract}
          >
            afficheXY()
          </button>
          <button type="button" onClick={() => call(() => contract.methods.surface().call())} disabled={!contract}>
            surface()
          </button>
          <button type="button" onClick={() => call(() => contract.methods.afficheInfos().call())} disabled={!contract}>
            afficheInfos()
          </button>
          <button
            type="button"
            onClick={() => call(() => contract.methods.afficheLoLa().call(), (size) => `longueur = ${size[0]}, largeur = ${size[1]}`)}
            disabled={!contract}
          >
            afficheLoLa()
          </button>
        </div>

        {(callError || tx.error || contractError) && <p className="error-text">{callError || tx.error || contractError}</p>}
      </section>
      <ResultBox value={tx.loading ? "Sending transaction..." : result} />
      <TransactionInfo receipt={tx.transaction} />
    </div>
  );
}

export default Exercise7Page;
