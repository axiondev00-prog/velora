
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./Contact.css";

// Replace with your real contact details
const WHATSAPP_NUMBER = "2348074113199";
const INSTAGRAM_USERNAME = "yourusername";

function Contact() {
  const whatsappMessage = encodeURIComponent(
    "Hello VELORA! I would like to make an enquiry."
  );

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

  const instagramLink = `https://www.instagram.com/${INSTAGRAM_USERNAME}/`;

  return (
    <>
      <Navbar />

      <main className="contact-page">

        <section className="contact-hero">
          <span className="contact-label">WE ARE HERE TO HELP</span>

          <h1>Let's Talk.</h1>

          <p>
            Have a question about a product, service or listing?
            Choose your preferred platform and connect with us directly.
          </p>
        </section>

        <section className="contact-container">

          <div className="contact-heading">
            <span>GET IN TOUCH</span>
            <h2>How would you like to contact us?</h2>
            <p>
              Choose WhatsApp or Instagram. We'd love to hear from you.
            </p>
          </div>

          <div className="contact-options">

            {/* WHATSAPP */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card whatsapp-card"
            >
              <div className="contact-icon whatsapp-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7A8.5 8.5 0 1 1 20.5 11.5Z" />
                  <path d="M8.5 8.5c.5 2.5 2.5 4.5 5 5l1.3-1.3 2 1c-.2 1.4-1.3 2.2-2.7 2-3.5-.5-6.3-3.3-6.8-6.8-.2-1.4.6-2.5 2-2.7l1 2-1.8 0.8Z" />
                </svg>
              </div>

              <h3>WhatsApp</h3>

              <p>
                Chat with us directly on WhatsApp for enquiries and assistance.
              </p>

              <span className="contact-action">
                Chat on WhatsApp ↗
              </span>
            </a>

            {/* INSTAGRAM */}
            <a
              href={instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card instagram-card"
            >
              <div className="contact-icon instagram-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
                </svg>
              </div>

              <h3>Instagram</h3>

              <p>
                Follow us on Instagram and send us a direct message for enquiries.
              </p>

              <span className="contact-action">
                Visit Instagram ↗
              </span>
            </a>

          </div>

          <div className="contact-note">
            <p>
              <strong>VELORA</strong> — Everything you need. All in one place.
            </p>
          </div>

        </section>
      </main>

      <Footer />
    </>
  );
}

export default Contact;
