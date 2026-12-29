import { useNavigate } from "react-router-dom";
import ItemForm from "../components/ItemForm";

export default function ReportItem() {
  const navigate = useNavigate();
  return (
    <main className="page">
      <div className="page-heading"><div><p className="eyebrow">New Report</p><h1>Report a Lost or Found Item</h1></div></div>
      <ItemForm onCreated={() => navigate("/browse")} />
    </main>
  );
}
