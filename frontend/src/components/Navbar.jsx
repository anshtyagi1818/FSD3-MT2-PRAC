import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink className="brand" to="/">Campus Lost & Found</NavLink>
      <div className="nav-links">
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/report">Report Item</NavLink>
        <NavLink to="/browse">Browse Items</NavLink>
      </div>
    </nav>
  );
}
