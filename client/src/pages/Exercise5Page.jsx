import { useState } from "react";
import PageHeader from "../components/PageHeader";
import ResultBox from "../components/ResultBox";
import { useContract } from "../hooks/useContract";

function Exercise5Page({ blockchain }) {
  const { contract, contractError } = useContract(blockchain, "Exercise5");
  const [number, setNumber] = useState("12");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setError("");
    try {
      const label = await contract.methods.pairOuImpair(number).call();
      const isEven = await contract.methods.estPair(number).call();
      setResult(`${label} (${isEven ? "estPair = true" : "estPair = false"})`);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="page-stack">
      <PageHeader title="5. Even or odd" subtitle="Verify if a uint value is pair or impair." />
      <section className="panel">
        <form className="form-grid" onSubmit={submit}>
          <label>
            Number
            <input type="number" min="0" value={number} onChange={(event) => setNumber(event.target.value)} />
          </label>
          <button type="submit" disabled={!contract}>Verify</button>
        </form>
        {(error || contractError) && <p className="error-text">{error || contractError}</p>}
      </section>
      <ResultBox value={result} />
    </div>
  );
}

export default Exercise5Page;
