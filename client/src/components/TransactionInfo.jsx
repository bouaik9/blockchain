function TransactionInfo({ receipt }) {
  if (!receipt) {
    return (
      <section className="panel compact-panel">
        <h2>Transaction</h2>
        <p className="muted">No transaction yet.</p>
      </section>
    );
  }

  return (
    <section className="panel compact-panel">
      <h2>Transaction</h2>
      <dl className="info-list">
        <div>
          <dt>Hash</dt>
          <dd title={receipt.transactionHash}>{receipt.transactionHash}</dd>
        </div>
        <div>
          <dt>Gas used</dt>
          <dd>{receipt.gasUsed}</dd>
        </div>
        <div>
          <dt>Block</dt>
          <dd>{receipt.blockNumber}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>{receipt.status ? "Success" : "Failed"}</dd>
        </div>
      </dl>
    </section>
  );
}

export default TransactionInfo;
