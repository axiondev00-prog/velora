
import { useState } from "react";
import "./Newsletter.css";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    setMessage("Thank you for subscribing to VELORA!");
    setEmail("");
  };

  return (
    <section className="newsletter-section">
      <div className="newsletter-container">

        <div className="newsletter-content">
          <span className="newsletter-label">
            STAY CONNECTED
          </span>

          <h2>
            Get the Latest from <span>VELORA</span>
          </h2>

          <p>
            Subscribe to receive exclusive offers, new arrivals,
            special discounts and updates from our marketplace.
          </p>

          <form
            className="newsletter-form"
            onSubmit={handleSubmit}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setMessage("");
              }}
              required
            />

            <button type="submit">
              Subscribe <span>↗</span>
            </button>
          </form>

          {message && (
            <p className="newsletter-message" role="status">
              {message}
            </p>
          )}

          <small>
            By subscribing, you agree to receive updates from VELORA.
          </small>
        </div>

        <div className="newsletter-decoration">
          <span className="newsletter-circle circle-one"></span>
          <span className="newsletter-circle circle-two"></span>
          <span className="newsletter-v">V</span>
        </div>

      </div>
    </section>
  );
}

export default Newsletter;
