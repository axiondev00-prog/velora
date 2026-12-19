
import { useState } from "react";
import "./Settings.css";

function Settings() {
  const [settings, setSettings] = useState({
    storeName: "VELORA",
    email: "axiondev00@gmail.com",
    phone: "",
    location: "Nigeria",
    description: "Your destination for quality products and services.",
    notifications: true,
    maintenance: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Settings updated in this demo. Backend saving is not connected yet.");
  };

  return (
    <div className="admin-settings">
      <div className="settings-heading">
        <span>VELORA / SETTINGS</span>
        <h1>Store Settings</h1>
        <p>Manage your marketplace information and preferences.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <section className="settings-card">
          <h2>Store Information</h2>
          <p>Update your public marketplace details.</p>

          <div className="settings-grid">
            <label>
              Store Name
              <input
                name="storeName"
                value={settings.storeName}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Contact Email
              <input
                type="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Phone Number
              <input
                name="phone"
                value={settings.phone}
                onChange={handleChange}
                placeholder="Enter contact number"
              />
            </label>

            <label>
              Country
              <input
                name="location"
                value={settings.location}
                onChange={handleChange}
              />
            </label>
          </div>

          <label className="settings-description">
            Store Description
            <textarea
              name="description"
              value={settings.description}
              onChange={handleChange}
              rows="4"
            />
          </label>
        </section>

        <section className="settings-card">
          <h2>Preferences</h2>
          <p>Control how your marketplace operates.</p>

          <label className="settings-switch">
            <span>
              <strong>Email Notifications</strong>
              <small>Receive notifications about store activity.</small>
            </span>
            <input
              type="checkbox"
              name="notifications"
              checked={settings.notifications}
              onChange={handleChange}
            />
          </label>

          <label className="settings-switch">
            <span>
              <strong>Maintenance Mode</strong>
              <small>Enable this when temporarily taking the store offline.</small>
            </span>
            <input
              type="checkbox"
              name="maintenance"
              checked={settings.maintenance}
              onChange={handleChange}
            />
          </label>
        </section>

        <button className="settings-save" type="submit">
          Save Changes →
        </button>
      </form>
    </div>
  );
}

export default Settings;
