import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";
import VeloraLogo from "../../assets/Velora-logo.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar-wrapper">
      {/* ANNOUNCEMENT BAR */}
      <div className="announcement-bar">
        <p>Discover more. Shop smarter. Welcome to VELORA.</p>
      </div>

      {/* MAIN NAVBAR */}
      <nav className="navbar">
        {/* LOGO */}
        <Link to="/home" className="navbar-logo" onClick={closeMenu}>
          <img src={VeloraLogo} alt="VELORA" />
        </Link>

        {/* NAVIGATION LINKS */}
        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <NavLink to="/home" onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/products" onClick={closeMenu}>
            Marketplace
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>

          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>
        </div>

        {/* NAVBAR ACTIONS */}
        <div className="navbar-actions">
          {/* BECOME A SELLER BUTTON */}
          <Link
            to="/become-a-seller"
            className="seller-button"
            onClick={closeMenu}
          >
            Become a seller
            <span className="seller-arrow">↗</span>
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            className={`menu-toggle ${menuOpen ? "open" : ""}`}
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
