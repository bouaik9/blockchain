import { Link } from "react-router-dom";

function PageHeader({ title, subtitle }) {
  return (
    <header className="page-header">
      <Link className="back-link" to="/">
        Back home
      </Link>
      <div>
        <p className="eyebrow">Exercise</p>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
    </header>
  );
}

export default PageHeader;
