import { useState } from "react";
import PageHeader from "../components/PageHeader";
import ResultBox from "../components/ResultBox";
import { useContract } from "../hooks/useContract";

function Exercise1Page({ blockchain }) {
  const { contract, contractError } = useContract(blockchain, "Exercise1");
  const [a, setA] = useState("4");
  const [b, setB] = useState("9");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function callAddition1() {
    await runCall(async () => contract.methods.addition1().call());
  }

  async function callAddition2(event) {
    event.preventDefault();
    await runCall(async () => contract.methods.addition2(a, b).call());
  }

  async function runCall(action) {
    setLoading(true);
    setError("");
    try {
      setResult(await action());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-stack">
      <PageHeader title="1. Addition" subtitle="Use a view function with state variables and a pure function with input values." />
      <section className="panel">
        <div className="actions-row">
          <button type="button" onClick={callAddition1} disabled={!contract || loading}>
            addition1()
          </button>
        </div>

        <form className="form-grid" onSubmit={callAddition2}>
          <label>
            A
            <input type="number" min="0" value={a} onChange={(event) => setA(event.target.value)} />
          </label>
          <label>
            B
            <input type="number" min="0" value={b} onChange={(event) => setB(event.target.value)} />
          </label>
          <button type="submit" disabled={!contract || loading}>
            addition2()
          </button>
        </form>

        {(error || contractError) && <p className="error-text">{error || contractError}</p>}
      </section>
      <ResultBox value={loading ? "Loading..." : result} />
    </div>
  );
}

export default Exercise1Page;
