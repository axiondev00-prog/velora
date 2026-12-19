
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Register.css";
import VeloraLogo from "../../assets/Velora-logo.png";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (!agreeTerms) {
      alert("Please agree to the Terms and Conditions.");
      return;
    }

    console.log("Registration submitted:", formData);
  };

  return (
    <div className="register-page">

      {/* LEFT BRANDING SECTION */}
      <section className="register-brand">

        <img
          src={VeloraLogo}
          alt="VELORA"
          className="brand-logo"
        />

        <div className="brand-content">
          <span>JOIN THE VELORA EXPERIENCE</span>

          <h2>
           Everyday in one place.
          </h2>

          <p>
            Create your account and explore a world of
            timeless fashion, everyday essentials.
          </p>
        </div>

        <p className="brand-footer">
          © 2026 VELORA. ALL RIGHTS RESERVED.
        </p>

      </section>

      {/* RIGHT REGISTER SECTION */}
      <div className="register-container">

        <img
          src={VeloraLogo}
          alt="VELORA Logo"
          className="register-logo"
        />

        <div className="register-heading">
          <h1>Create an account</h1>
          <p>Join VELORA and start your shopping journey.</p>
        </div>

        <form onSubmit={handleSubmit}>

          {/* FIRST AND LAST NAME */}
          <div className="name-fields">

            <div className="form-group">
              <label htmlFor="firstName">First name</label>

              <input
                type="text"
                id="firstName"
                name="firstName"
                placeholder="First name"
                value={formData.firstName}
                onChange={handleChange}
                autoComplete="given-name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="lastName">Last name</label>

              <input
                type="text"
                id="lastName"
                name="lastName"
                placeholder="Last name"
                value={formData.lastName}
                onChange={handleChange}
                autoComplete="family-name"
                required
              />
            </div>

          </div>

          {/* EMAIL */}
          <div className="form-group">
            <label htmlFor="email">Email address</label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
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
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
                minLength={8}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm password</label>

            <div className="password-input">

              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
                minLength={8}
                required
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>

            </div>
          </div>

          {/* TERMS AND CONDITIONS */}
          <div className="register-terms">

            <label>
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
              />

              <span>
                I agree to VELORA's{" "}
                <Link to="/terms">Terms and Conditions</Link>
                {" "}and{" "}
                <Link to="/privacy">Privacy Policy</Link>.
              </span>
            </label>

          </div>

          {/* SUBMIT */}
          
          <Link to="/Home">
          <button type="submit" className="register-button">
            Create Account
          </button></Link>

        </form>

        <div className="register-divider">
          <span>OR</span>
        </div>

        <p className="signin-text">
          Already have an account?
          <Link to="/login"> Sign in</Link>
        </p>

        <p className="register-footer">
          Your style journey starts here.
        </p>

      </div>

    </div>
  );
}

export default Register;
