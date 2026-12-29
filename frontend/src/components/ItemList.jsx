import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

export default function ItemList({ items, onDelete }) {
  if (!items.length) return <div className="empty-state">No item reports found.</div>;

  return (
    <div className="item-grid">
      {items.map((item) => (
        <article className="item-card" key={item._id}>
          <div className="item-card-header">
            <span className={`type-label ${item.reportType.toLowerCase()}`}>{item.reportType}</span>
            <StatusBadge status={item.status} />
          </div>
          <h3>{item.itemName}</h3>
          <p>{item.description}</p>
          <dl>
            <div><dt>Category</dt><dd>{item.category}</dd></div>
            <div><dt>Location</dt><dd>{item.location}</dd></div>
          </dl>
          <div className="card-actions">
            <Link className="button" to={`/items/${item._id}`}>View Details</Link>
            <button className="danger" type="button" onClick={() => onDelete(item._id)}>Delete</button>
          </div>
        </article>
      ))}
    </div>
  );
}
