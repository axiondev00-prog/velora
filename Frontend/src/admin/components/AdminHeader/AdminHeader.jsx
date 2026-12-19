
import "./AdminHeader.css";

function AdminHeader() {
  return (
    <header className="admin-header">
      <div>
        <span className="admin-header-label">VELORA / ADMIN PANEL</span>
        <h2>Store Management</h2>
      </div>

      <div className="admin-header-right">
        <div className="admin-status">
          <span></span>
          Store Active
        </div>

        <div className="admin-header-avatar">A</div>
      </div>
    </header>
  );
}

export default AdminHeader;
