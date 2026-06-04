function ResultBox({ label = "Result", value }) {
  return (
    <section className="result-box">
      <span>{label}</span>
      <strong>{value === "" || value === null || value === undefined ? "-" : value}</strong>
    </section>
  );
}

export default ResultBox;
