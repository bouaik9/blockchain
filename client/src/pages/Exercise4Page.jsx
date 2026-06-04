import { useState } from "react";
import PageHeader from "../components/PageHeader";
import ResultBox from "../components/ResultBox";
import { useContract } from "../hooks/useContract";

function Exercise4Page({ blockchain }) {
  const { contract, contractError } = useContract(blockchain, "Exercise4");
  const [number, setNumber] = useState("5");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setError("");
    try {
      const isPositive = await contract.methods.estPositif(number).call();
      setResult(isPositive ? "Positive or zero" : "Negative");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="page-stack">
      <PageHeader title="4. Positive number" subtitle="Call estPositif(int) with a signed integer." />
      <section className="panel">
        <form className="form-grid" onSubmit={submit}>
          <label>
            Number
            <input type="number" value={number} onChange={(event) => setNumber(event.target.value)} />
          </label>
          <button type="submit" disabled={!contract}>estPositif()</button>
        </form>
        {(error || contractError) && <p className="error-text">{error || contractError}</p>}
      </section>
      <ResultBox value={result} />
    </div>
  );
}

export default Exercise4Page;
