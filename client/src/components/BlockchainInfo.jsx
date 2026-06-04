function BlockchainInfo({ account, networkId, latestBlock, balance, loading, error }) {
  return (
    <section className="panel compact-panel">
      <h2>Blockchain</h2>
      {loading && <p className="muted">Connecting...</p>}
      {error && <p className="error-text">{error}</p>}
      {!loading && !error && (
        <dl className="info-list">
          <div>
            <dt>Account</dt>
            <dd title={account}>{account || "No account"}</dd>
          </div>
          <div>
            <dt>Network ID</dt>
            <dd>{networkId || "-"}</dd>
          </div>
          <div>
            <dt>Latest block</dt>
            <dd>{latestBlock || "-"}</dd>
          </div>
          <div>
            <dt>Balance</dt>
            <dd>{Number(balance || 0).toFixed(4)} ETH</dd>
          </div>
        </dl>
      )}
    </section>
  );
}

export default BlockchainInfo;
