import { useState } from "react";
import { createItem } from "../services/item.service";

const initialForm = {
  itemName: "",
  description: "",
  reportType: "Lost",
  category: "Electronics",
  location: "",
  reportDate: new Date().toISOString().slice(0, 10),
  studentName: "",
  rollNumber: "",
  contactEmail: ""
};

export default function ItemForm({ onCreated }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSaving(true);
    try {
      await createItem(form);
      setForm(initialForm);
      if (onCreated) onCreated();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="card form-grid" onSubmit={handleSubmit}>
      {error && <div className="alert error">{error}</div>}
      <label>Item Name<input name="itemName" value={form.itemName} onChange={handleChange} required /></label>
      <label>Report Type<select name="reportType" value={form.reportType} onChange={handleChange}>
        <option>Lost</option><option>Found</option>
      </select></label>
      <label>Category<select name="category" value={form.category} onChange={handleChange}>
        {["Electronics", "ID Card", "Books", "Bags", "Accessories", "Other"].map((category) =>
          <option key={category}>{category}</option>)}
      </select></label>
      <label>Location<input name="location" value={form.location} onChange={handleChange} required /></label>
      <label>Report Date<input type="date" name="reportDate" value={form.reportDate} onChange={handleChange} required /></label>
      <label>Student Name<input name="studentName" value={form.studentName} onChange={handleChange} required /></label>
      <label>Roll Number<input name="rollNumber" value={form.rollNumber} onChange={handleChange} required /></label>
      <label>Contact Email<input type="email" name="contactEmail" value={form.contactEmail} onChange={handleChange} required /></label>
      <label className="full-width">Description<textarea name="description" value={form.description} onChange={handleChange} rows="4" required /></label>
      <button className="primary full-width" type="submit" disabled={saving}>{saving ? "Submitting..." : "Submit Report"}</button>
    </form>
  );
}
