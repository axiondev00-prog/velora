
import { useEffect, useState } from "react";
import "./Dashboard.css";

const initialStats = [
  {
    title: "Total Products",
    value: 360,
    icon: "▣",
    note: "Products in your catalogue",
    color: "green",
  },
  {
    title: "Categories",
    value: 6,
    icon: "▦",
    note: "Active store categories",
    color: "gold",
  },
  {
    title: "Available Products",
    value: 342,
    icon: "✓",
    note: "Currently available",
    color: "blue",
  },
  {
    title: "Unavailable",
    value: 18,
    icon: "◷",
    note: "Currently unavailable",
    color: "red",
  },
];

function Dashboard() {
  const [stats, setStats] = useState(initialStats);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  const activities = [
    {
      title: "Product catalogue created",
      description: "Your product collection is ready for management.",
      time: "Recently",
      icon: "▣",
    },
    {
      title: "Categories organized",
      description: "Your six main store categories are configured.",
      time: "Recently",
      icon: "▦",
    },
    {
      title: "Admin dashboard started",
      description: "Your store management workspace is being built.",
      time: "Recently",
      icon: "⚙",
    },
  ];

  return (
    <div className={`dashboard-page ${visible ? "dashboard-visible" : ""}`}>
      <div className="dashboard-welcome">
        <div>
          <span className="dashboard-eyebrow">YOUR STORE AT A GLANCE</span>
          <h1>Welcome back, Admin 👋</h1>
          <p>Here's what's happening with your VELORA store.</p>
        </div>

        <div className="dashboard-date">
          <span>STORE DASHBOARD</span>
          <strong>{new Date().toLocaleDateString("en-NG", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}</strong>
        </div>
      </div>

      <div className="dashboard-stats">
        {stats.map((stat, index) => (
          <div
            className={`stat-card stat-${stat.color}`}
            key={stat.title}
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            <div className="stat-top">
              <span className="stat-icon">{stat.icon}</span>
              <span className="stat-menu">•••</span>
            </div>

            <p>{stat.title}</p>
            <h2>{stat.value.toLocaleString()}</h2>
            <span className="stat-note">{stat.note}</span>
          </div>
        ))}
      </div>

      <div className="dashboard-main-grid">
        <section className="dashboard-panel">
          <div className="panel-heading">
            <div>
              <h3>Store Overview</h3>
              <p>Your catalogue management summary</p>
            </div>
            <span className="panel-badge">OVERVIEW</span>
          </div>

          <div className="overview-content">
            <div className="overview-circle">
              <div>
                <strong>95%</strong>
                <span>Available</span>
              </div>
            </div>

            <div className="overview-details">
              <div>
                <span className="overview-dot green-dot"></span>
                <p>Available</p>
                <strong>342</strong>
              </div>

              <div>
                <span className="overview-dot red-dot"></span>
                <p>Unavailable</p>
                <strong>18</strong>
              </div>

              <div>
                <span className="overview-dot gold-dot"></span>
                <p>Total</p>
                <strong>360</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="dashboard-panel">
          <div className="panel-heading">
            <div>
              <h3>Quick Actions</h3>
              <p>Manage your store faster</p>
            </div>
          </div>

          <div className="quick-actions">
            <button onClick={() => window.location.href = "/admin/products/add"}>
              <span>＋</span>
              <div>
                <strong>Add Product</strong>
                <small>Create a new listing</small>
              </div>
              <b>↗</b>
            </button>

            <button onClick={() => window.location.href = "/admin/products"}>
              <span>▣</span>
              <div>
                <strong>Manage Products</strong>
                <small>Edit your catalogue</small>
              </div>
              <b>↗</b>
            </button>

            <button onClick={() => window.location.href = "/admin/categories"}>
              <span>▦</span>
              <div>
                <strong>Manage Categories</strong>
                <small>Organize your listings</small>
              </div>
              <b>↗</b>
            </button>
          </div>
        </section>
      </div>

      <section className="dashboard-panel activity-panel">
        <div className="panel-heading">
          <div>
            <h3>Recent Activity</h3>
            <p>Updates from your store workspace</p>
          </div>
          <span className="activity-label">LATEST UPDATES</span>
        </div>

        <div className="activity-list">
          {activities.map((activity, index) => (
            <div className="activity-item" key={index}>
              <div className="activity-icon">{activity.icon}</div>

              <div className="activity-info">
                <strong>{activity.title}</strong>
                <p>{activity.description}</p>
              </div>

              <span className="activity-time">{activity.time}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
