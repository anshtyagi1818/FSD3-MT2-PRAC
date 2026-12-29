import { useEffect, useState } from "react";
import ItemList from "../components/ItemList";
import { deleteItem, getItems } from "../services/item.service";

export default function BrowseItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");

  const loadItems = async () => {
    try {
      setError("");
      const data = await getItems({
        search: search || undefined,
        type: type || undefined,
        category: category || undefined
      });
      setItems(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => { loadItems(); }, [search, type, category]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item report?")) return;
    try {
      await deleteItem(id);
      await loadItems();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="page">
      <div className="page-heading"><div><p className="eyebrow">Explore</p><h1>Browse Item Reports</h1></div></div>
      {error && <div className="alert error">{error}</div>}
      <section className="filters card">
        <label>Search by name<input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="e.g. Laptop" /></label>
        <label>Report type<select value={type} onChange={(event) => setType(event.target.value)}>
          <option value="">All Types</option><option>Lost</option><option>Found</option>
        </select></label>
        <label>Category<select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="">All Categories</option>
          {["Electronics", "ID Card", "Books", "Bags", "Accessories", "Other"].map((value) => <option key={value}>{value}</option>)}
        </select></label>
      </section>
      <ItemList items={items} onDelete={handleDelete} />
    </main>
  );
}
