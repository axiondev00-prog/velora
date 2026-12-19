import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./About.css";

function About() {
  return (
    <>
      <Navbar />

      <main className="about-page">
        <section className="about-hero">
          <span>GET TO KNOW US</span>
          <h1>
            Welcome to <span>VELORA.</span>
          </h1>
          <p>Everything you need. All in one place.</p>

          
        </section>

        <section className="about-content">
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200"
              alt="Shopping and marketplace"
            />
          </div>

          <div className="about-text">
            <span>OUR STORY</span>
            <h2>A marketplace built around you.</h2>

            

            <p>
              VELORA is a marketplace designed to bring different products,
              services and opportunities together in one convenient place.
            </p>

            <p>
              From fashion and electronics to cars, real estate and digital
              services, we make it easier to discover what you need and connect
              directly with sellers.
            </p>

            <p>Browse, explore and find something that fits your needs.</p>
            <br/>
            <p className="footer-creator">
              Designed & Developed by{" "}
              <a
                href="https://axion-flame.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                AXION ↗
              </a>
            </p>

            <Link to="/products" className="about-button">
              Explore Marketplace
            </Link>
          </div>

          
        </section>

        <section className="about-values">
          <div>
            <h3>Our Mission</h3>
            <p>
              To make discovering products and services simple and convenient.
            </p>
          </div>

          <div>
            <h3>Our Vision</h3>
            <p>
              To create a marketplace where people can discover opportunities in
              one place.
            </p>
          </div>

          <div>
            <h3>Our Promise</h3>
            <p>
              A simple browsing experience and direct connections with sellers.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default About;
