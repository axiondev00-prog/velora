
import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-container">

        {/* LEFT CONTENT */}
        <div className="hero-content">

          <span className="hero-label">
            <span className="hero-label-line"></span>
            THE VELORA COLLECTION
          </span>

          <h1>
            Discover More.
            <span> Live Better.</span>
          </h1>

          <p className="hero-description">
            Explore a thoughtfully organised marketplace for fashion,
            electronics, beauty, vehicles, property and digital services.
            Find what you need and connect with sellers with ease.
          </p>

          <div className="hero-buttons">
            <Link to="/products" className="hero-btn-primary">
              Shop Now
              <span>→</span>
            </Link>

            <Link to="/products" className="hero-btn-secondary">
              Explore Collection
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <h3>6</h3>
              <p>Marketplace categories</p>
            </div>

            <span className="hero-stat-divider"></span>

            <div>
              <h3>One</h3>
              <p>Simple shopping destination</p>
            </div>
          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="hero-image-wrapper">

          <div className="hero-image-bg"></div>

          <img
            src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1000&auto=format&fit=crop&q=85"
            alt="VELORA fashion collection"
            className="hero-image"
          />

          <div className="hero-image-badge">
            <span>THE VELORA EXPERIENCE</span>
            <strong>Discover what<br />moves you.</strong>
          </div>

          <div className="hero-image-caption">
            <span>CURATED DISCOVERY</span>
            <span>MADE FOR EVERYDAY LIFE</span>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;
