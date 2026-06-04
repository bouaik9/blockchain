import { useState } from "react";
import PageHeader from "../components/PageHeader";
import ResultBox from "../components/ResultBox";
import { useContract } from "../hooks/useContract";

function Exercise2Page({ blockchain }) {
  const { contract, contractError } = useContract(blockchain, "Exercise2");
  const [etherAmount, setEtherAmount] = useState("1");
  const [weiAmount, setWeiAmount] = useState("1000000000000000000");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function runConversion(action) {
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
      <PageHeader title="2. Cryptocurrency converter" subtitle="Convert whole ether values to wei and wei values back to ether." />
      <section className="panel split-panel">
        <form className="form-grid" onSubmit={(event) => {
          event.preventDefault();
          runConversion(() => contract.methods.etherEnWei(etherAmount).call());
        }}>
          <label>
            Ether
            <input type="number" min="0" value={etherAmount} onChange={(event) => setEtherAmount(event.target.value)} />
          </label>
          <button type="submit" disabled={!contract || loading}>
            etherEnWei()
          </button>
        </form>

        <form className="form-grid" onSubmit={(event) => {
          event.preventDefault();
          runConversion(() => contract.methods.weiEnEther(weiAmount).call());
        }}>
          <label>
            Wei
            <input type="number" min="0" value={weiAmount} onChange={(event) => setWeiAmount(event.target.value)} />
          </label>
          <button type="submit" disabled={!contract || loading}>
            weiEnEther()
          </button>
        </form>

        {(error || contractError) && <p className="error-text">{error || contractError}</p>}
      </section>
      <ResultBox value={loading ? "Loading..." : result} />
    </div>
  );
}

export default Exercise2Page;
