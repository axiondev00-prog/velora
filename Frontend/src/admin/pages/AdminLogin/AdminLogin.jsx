
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Temporary demo only. Replace with backend authentication.
    if (email === "admin@velora.com" && password === "admin123") {
      navigate("/admin");
    } else {
      alert("Invalid demo login details.");
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-brand">
          <h1>VELORA<span>.</span></h1>
          <p>ADMINISTRATION PORTAL</p>
        </div>

        <div className="admin-login-heading">
          <h2>Welcome Back</h2>
          <p>Sign in to manage your marketplace.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label>
            Email Address
            <input
              type="email"
              placeholder="admin@velora.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label>
            Password
            <div className="admin-password-field">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </label>

          <button type="submit" className="admin-login-submit">
            Sign In →
          </button>
        </form>

        <p className="admin-login-footer">
          VELORA Store Management System
        </p>
      </div>
    </div>
  );
}

export default AdminLogin;