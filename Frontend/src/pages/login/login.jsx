
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Login.css";
import VeloraLogo from "../../assets/Velora-logo.png";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login submitted");
  };

  return (
    <div className="login-page">

      {/* LEFT BRANDING SECTION */}
      <section className="login-brand">

        <img
          src={VeloraLogo}
          alt="VELORA"
          className="brand-logo"
        />

        <div className="brand-content">
          <span>THE VELORA EXPERIENCE</span>

          <h2>
            Everyday in one place.
          </h2>

          <p>
            From everyday essentials to digital services, discover everything you need in one place.
          </p>
        </div>

        <p className="brand-footer">
          © 2026 VELORA. ALL RIGHTS RESERVED.
        </p>

      </section>

      {/* RIGHT LOGIN SECTION */}
      <div className="login-container">

        <img
          className="logo"
          src={VeloraLogo}
          alt="VELORA Logo"
        />

        <div className="login-heading">
          <h1>Welcome back</h1>
          <p>Sign in to continue shopping with VELORA.</p>
        </div>

        <form onSubmit={handleSubmit}>

          {/* EMAIL */}
          <div className="form-group">
            <label htmlFor="email">Email address</label>

            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              autoComplete="email"
              required
            />
          </div>

          {/* PASSWORD */}
          <div className="form-group">
            <label htmlFor="password">Password</label>

            <div className="password-input">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* LOGIN OPTIONS */}
          <div className="login-options">

            <label className="remember-me">
              <input type="checkbox" />
              Remember me
            </label>

            <Link to="/forgot-password">
              Forgot password?
            </Link>

          </div>

          {/* LOGIN BUTTON */}
          
          <Link to="/Home">
          <button type="submit" className="login-button">
            Sign In
          </button></Link>

        </form>

        <div className="login-divider">
          <span>OR</span>
        </div>

        {/* REGISTER LINK */}
        <p className="signup-text">
          Don't have an account?
          <Link to="/register">Create account</Link>
        </p>

        <p className="login-footer">
          By signing in, you agree to VELORA's Terms & Privacy Policy.
        </p>

      </div>

    </div>
  );
}

export default Login;
