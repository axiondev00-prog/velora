
import { useState } from "react";
import { Link } from "react-router-dom";
import "./ForgotPassword.css";
import VeloraLogo from "../../assets/Velora-logo.png";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    // Frontend demonstration only.
    setSubmitted(true);
  };

  return (
    <div className="forgot-page">

      {/* LEFT BRANDING SECTION */}
      <section className="forgot-brand">

        <img
          src={VeloraLogo}
          alt="VELORA"
          className="brand-logo"
        />

        <div className="brand-content">
          <span>THE VELORA EXPERIENCE</span>

          <h2>
            Your style journey is always worth returning to.
          </h2>

          <p>
            Great style never goes out of fashion.
            Get back to discovering pieces that express you.
          </p>
        </div>

        <p className="brand-footer">
          © 2026 VELORA. ALL RIGHTS RESERVED.
        </p>

      </section>

      {/* RIGHT RESET PASSWORD SECTION */}
      <div className="forgot-container">

        <img
          src={VeloraLogo}
          alt="VELORA Logo"
          className="forgot-logo"
        />

        {!submitted ? (
          <>
            <div className="forgot-heading">
              <h1>Forgot password?</h1>

              <p>
                No worries! Enter your email address below
                and we'll help you reset your password.
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="form-group">
                <label htmlFor="email">Email address</label>

                <input
                  type="email"
                  id="email"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              <button type="submit" className="forgot-button">
                Send Reset Link
              </button>

            </form>

            <div className="forgot-back">
              <Link to="/login">
                ← Back to Sign In
              </Link>
            </div>
          </>
        ) : (
          <div className="forgot-success">

            <div className="success-icon">
              ✓
            </div>

            <h1>Check your email</h1>

            <p>
              If an account exists for <strong>{email}</strong>,
              password reset instructions will be sent to that address.
            </p>

            <button
              type="button"
              className="forgot-button"
              onClick={() => setSubmitted(false)}
            >
              Try another email
            </button>

            <div className="forgot-back">
              <Link to="/login">
                ← Back to Sign In
              </Link>
            </div>

          </div>
        )}

        <p className="forgot-footer">
          Need help? We're here to make your shopping experience better.
        </p>

      </div>

    </div>
  );
}

export default ForgotPassword;
