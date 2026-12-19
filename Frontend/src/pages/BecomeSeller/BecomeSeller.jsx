
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./BecomeSeller.css";

const NIGERIAN_STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi",
  "Bayelsa", "Benue", "Borno", "Cross River", "Delta",
  "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT - Abuja",
  "Gombe", "Imo", "Jigawa", "Kaduna", "Kano",
  "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos",
  "Nasarawa", "Niger", "Ogun", "Ondo", "Osun",
  "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba",
  "Yobe", "Zamfara"
];

const CATEGORIES = [
  "Fashion",
  "Electronics",
  "Beauty & Fragrance",
  "Cars",
  "Digital Services",
  "Real Estate",
  "Other"
];

function BecomeSeller() {
  const formRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [imageName, setImageName] = useState("");

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      setImageName("");
      return;
    }

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image file.");
      setMessageType("error");
      event.target.value = "";
      setImageName("");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Your product image must be 5MB or less.");
      setMessageType("error");
      event.target.value = "";
      setImageName("");
      return;
    }

    setMessage("");
    setImageName(file.name);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage("");
    setMessageType("");

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setMessage("Email service is not configured yet. Please try again later.");
      setMessageType("error");
      return;
    }

    const image = formRef.current.product_image.files[0];

    if (!image) {
      setMessage("Please upload an image of your product or service.");
      setMessageType("error");
      return;
    }

    setLoading(true);

    try {
      await emailjs.sendForm(
        serviceId,
        templateId,
        formRef.current,
        { publicKey }
      );

      setMessage(
        "Your seller application has been submitted successfully! We will review it and contact you."
      );
      setMessageType("success");

      formRef.current.reset();
      setImageName("");

    } catch (error) {
      console.error("Seller application error:", error);

      setMessage(
        "Sorry, your application could not be sent. Please try again."
      );
      setMessageType("error");

    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="seller-page">

        {/* PAGE HERO */}
        <section className="seller-hero">
          <span className="seller-hero-label">
            GROW WITH VELORA
          </span>

          <h1>
            Bring Your Business
            <span> To The Marketplace.</span>
          </h1>

          <p>
            Join VELORA and introduce your products and services
            to customers looking for something great.
          </p>
        </section>

        {/* APPLICATION FORM */}
        <section className="seller-form-section">

          <div className="seller-form-heading">
            <span>SELLER REGISTRATION</span>
            <h2>Become a VELORA Seller</h2>
            <p>
              Complete the application below. Our team will review
              your information and get back to you.
            </p>
          </div>

          <form
            ref={formRef}
            className="seller-form"
            onSubmit={handleSubmit}
            encType="multipart/form-data"
          >

            {/* PERSONAL INFORMATION */}
            <div className="seller-form-group">
              <div className="seller-section-title">
                <span>01</span>
                <h3>Personal Information</h3>
              </div>

              <div className="seller-form-grid">

                <div className="seller-field">
                  <label htmlFor="seller_name">Full Name *</label>
                  <input
                    id="seller_name"
                    type="text"
                    name="seller_name"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="seller-field">
                  <label htmlFor="seller_email">Email Address *</label>
                  <input
                    id="seller_email"
                    type="email"
                    name="seller_email"
                    placeholder="example@email.com"
                    required
                  />
                </div>

                <div className="seller-field">
                  <label htmlFor="seller_phone">Phone Number *</label>
                  <input
                    id="seller_phone"
                    type="tel"
                    name="seller_phone"
                    placeholder="08012345678"
                    required
                  />
                </div>

                <div className="seller-field">
                  <label htmlFor="seller_whatsapp">WhatsApp Number</label>
                  <input
                    id="seller_whatsapp"
                    type="tel"
                    name="seller_whatsapp"
                    placeholder="Your WhatsApp number"
                  />
                </div>

              </div>
            </div>

            {/* STORE INFORMATION */}
            <div className="seller-form-group">
              <div className="seller-section-title">
                <span>02</span>
                <h3>Store Information</h3>
              </div>

              <div className="seller-form-grid">

                <div className="seller-field">
                  <label htmlFor="store_name">Store / Business Name *</label>
                  <input
                    id="store_name"
                    type="text"
                    name="store_name"
                    placeholder="Enter your store name"
                    required
                  />
                </div>

                <div className="seller-field">
                  <label htmlFor="store_category">Business Category *</label>
                  <select
                    id="store_category"
                    name="store_category"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Select a category
                    </option>

                    {CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="seller-field seller-full-field">
                  <label htmlFor="store_description">
                    Tell us about your business *
                  </label>
                  <textarea
                    id="store_description"
                    name="store_description"
                    rows="4"
                    placeholder="Describe what you sell or the services you offer..."
                    required
                  />
                </div>

              </div>
            </div>

            {/* PRODUCT INFORMATION */}
            <div className="seller-form-group">
              <div className="seller-section-title">
                <span>03</span>
                <h3>Product or Service Sample</h3>
              </div>

              <div className="seller-form-grid">

                <div className="seller-field">
                  <label htmlFor="product_name">
                    Product / Service Name *
                  </label>
                  <input
                    id="product_name"
                    type="text"
                    name="product_name"
                    placeholder="What are you offering?"
                    required
                  />
                </div>

                <div className="seller-field">
                  <label htmlFor="product_price">
                    Price (₦)
                  </label>
                  <input
                    id="product_price"
                    type="text"
                    name="product_price"
                    placeholder="e.g. 45000 or Negotiable"
                  />
                </div>

                <div className="seller-field seller-full-field">
                  <label htmlFor="product_image">
                    Upload Product Image *
                  </label>

                  <label
                    htmlFor="product_image"
                    className="seller-upload-box"
                  >
                    <span className="seller-upload-icon">↑</span>
                    <strong>
                      {imageName || "Click to upload an image"}
                    </strong>
                    <small>JPG, PNG or WEBP · Maximum 5MB</small>
                  </label>

                  <input
                    id="product_image"
                    type="file"
                    name="product_image"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleImageChange}
                    required
                    hidden
                  />
                </div>

              </div>
            </div>

            {/* LOCATION */}
            <div className="seller-form-group">
              <div className="seller-section-title">
                <span>04</span>
                <h3>Business Location</h3>
              </div>

              <div className="seller-form-grid">

                <div className="seller-field">
                  <label htmlFor="state">State *</label>
                  <select
                    id="state"
                    name="state"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Select your state
                    </option>

                    {NIGERIAN_STATES.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="seller-field">
                  <label htmlFor="lga">Local Government Area *</label>
                  <input
                    id="lga"
                    type="text"
                    name="lga"
                    placeholder="Enter your LGA"
                    required
                  />
                </div>

                <div className="seller-field seller-full-field">
                  <label htmlFor="street_address">
                    Street / House Address *
                  </label>
                  <input
                    id="street_address"
                    type="text"
                    name="street_address"
                    placeholder="Enter your complete business address"
                    required
                  />
                </div>

                <div className="seller-field seller-full-field">
                  <label htmlFor="location_details">
                    Additional Location Information
                  </label>
                  <textarea
                    id="location_details"
                    name="location_details"
                    rows="3"
                    placeholder="Nearby landmarks, area, directions or other useful details..."
                  />
                </div>

              </div>
            </div>

            {/* SOCIAL MEDIA */}
            <div className="seller-form-group">
              <div className="seller-section-title">
                <span>05</span>
                <h3>Online Presence</h3>
              </div>

              <div className="seller-form-grid">

                <div className="seller-field">
                  <label htmlFor="instagram">Instagram Page</label>
                  <input
                    id="instagram"
                    type="text"
                    name="instagram"
                    placeholder="@yourbusiness"
                  />
                </div>

                <div className="seller-field">
                  <label htmlFor="website">Website (Optional)</label>
                  <input
                    id="website"
                    type="url"
                    name="website"
                    placeholder="https://yourwebsite.com"
                  />
                </div>

              </div>
            </div>

            {/* AGREEMENT */}
            <div className="seller-agreement">
              <label>
                <input
                  type="checkbox"
                  name="seller_agreement"
                  value="Agreed"
                  required
                />
                <span>
                  I confirm that the information provided is accurate
                  and that I am authorized to represent this business.
                </span>
              </label>
            </div>

            {/* STATUS MESSAGE */}
            {message && (
              <div
                className={`seller-message ${messageType}`}
                role="status"
              >
                {message}
              </div>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              className="seller-submit-btn"
              disabled={loading}
            >
              {loading ? "Submitting Application..." : "Submit Seller Application"}
              {!loading && <span>↗</span>}
            </button>

            <p className="seller-form-note">
              Your information will be sent to the VELORA team
              for review.
            </p>

          </form>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default BecomeSeller;