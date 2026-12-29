import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDashboardStats } from "../services/dashboard.service";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getDashboardStats().then(setStats).catch((err) => setError(err.message));
  }, []);

  const cards = stats ? [
    ["Total Reports", stats.total, "all"],
    ["Lost Items", stats.lost, "lost"],
    ["Found Items", stats.found, "found"],
    ["Open Reports", stats.open, "open"],
    ["Returned Items", stats.returned, "returned"]
  ] : [];

  return (
    <main className="page">
      <div className="page-heading">
        <div><p className="eyebrow">Overview</p><h1>Campus Activity Dashboard</h1></div>
        <Link className="primary" to="/report">+ Report an Item</Link>
      </div>
      {error && <div className="alert error">{error}</div>}
      <section className="stats-grid">
        {cards.map(([label, value, type]) => (
          <article className={`stat-card ${type}`} key={label}>
            <span>{label}</span><strong>{value}</strong>
          </article>
        ))}
      </section>
    </main>
  );
}
