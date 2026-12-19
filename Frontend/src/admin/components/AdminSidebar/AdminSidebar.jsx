
import { NavLink } from "react-router-dom";
import "./AdminSidebar.css";

const adminLinks = [
  { name: "Overview", path: "/admin", icon: "◫", end: true },
  { name: "Products", path: "/admin/products", icon: "▣" },
  { name: "Categories", path: "/admin/categories", icon: "▦" },
  { name: "Sellers", path: "/admin/sellers", icon: "♙" },
  { name: "Settings", path: "/admin/settings", icon: "⚙" },
];

function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <div className="admin-brand">
        <h2>VELORA<span>.</span></h2>
        <p>STORE MANAGEMENT</p>
      </div>

      <div className="admin-sidebar-label">MENU</div>

      <nav className="admin-nav">
        {adminLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.end}
            className={({ isActive }) =>
              `admin-nav-link ${isActive ? "active" : ""}`
            }
          >
            <span className="admin-nav-icon">{link.icon}</span>
            <span>{link.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="admin-sidebar-bottom">
        <div className="admin-profile">
          <div className="admin-avatar">A</div>
          <div>
            <h4>Administrator</h4>
            <p>Store Owner</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default AdminSidebar;
