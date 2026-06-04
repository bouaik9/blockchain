import { useState } from "react";

export function useTransaction(refresh) {
  const [transaction, setTransaction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function run(action) {
    setLoading(true);
    setError("");

    try {
      const receipt = await action();
      setTransaction(receipt);
      await refresh?.();
      return receipt;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }

  return {
    transaction,
    loading,
    error,
    run,
  };
}
