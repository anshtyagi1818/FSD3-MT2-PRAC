import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import { deleteItem, getItemById, updateItem } from "../services/item.service";

export default function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [status, setStatus] = useState("Open");
  const [error, setError] = useState("");

  useEffect(() => {
    getItemById(id).then((data) => { setItem(data); setStatus(data.status); }).catch((err) => setError(err.message));
  }, [id]);

  const handleUpdate = async () => {
    try {
      const updated = await updateItem(id, { status });
      setItem(updated);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this item report?")) return;
    try {
      await deleteItem(id);
      navigate("/browse");
    } catch (err) {
      setError(err.message);
    }
  };

  if (error) return <main className="page"><div className="alert error">{error}</div></main>;
  if (!item) return <main className="page"><p>Loading item details...</p></main>;

  return (
    <main className="page">
      <div className="page-heading"><div><p className="eyebrow">{item.reportType} report</p><h1>{item.itemName}</h1></div><StatusBadge status={item.status} /></div>
      <section className="details-card card">
        <div><h3>Description</h3><p>{item.description}</p></div>
        <dl className="detail-grid">
          <div><dt>Category</dt><dd>{item.category}</dd></div>
          <div><dt>Location</dt><dd>{item.location}</dd></div>
          <div><dt>Report Date</dt><dd>{new Date(item.reportDate).toLocaleDateString()}</dd></div>
          <div><dt>Reported By</dt><dd>{item.studentName}</dd></div>
          <div><dt>Roll Number</dt><dd>{item.rollNumber}</dd></div>
          <div><dt>Contact Email</dt><dd>{item.contactEmail}</dd></div>
        </dl>
        <div className="status-manager">
          <label>Update status<select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option>Open</option><option>Claimed</option><option>Returned</option>
          </select></label>
          <button className="primary" type="button" onClick={handleUpdate}>Save Status</button>
          <button className="danger" type="button" onClick={handleDelete}>Delete Report</button>
        </div>
      </section>
    </main>
  );
}
