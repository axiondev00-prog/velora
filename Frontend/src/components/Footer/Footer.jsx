
import { Link } from "react-router-dom";
import VeloraLogo from "../../assets/Velora-logo.png";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-content">

        <Link to="/home" className="footer-logo">
          <img src={VeloraLogo} alt="VELORA Logo" />
        </Link>

        <p className="footer-motto">
          A considered marketplace for the things, services and spaces that make everyday life better.
        </p>

        .l.

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} VELORA. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
