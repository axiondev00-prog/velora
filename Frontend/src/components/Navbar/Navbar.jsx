import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink } from "react-router-dom";
import { useWishlist } from "../../Context/WishlistContext";
import "./Navbar.css";
import VeloraLogo from "../../assets/Velora-logo.png";

const WHATSAPP_NUMBER = "2348074113199";

function formatPrice(price) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(Number(price) || 0);
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const {
    favorites,
    favoriteCount,
    removeFavorite,
  } = useWishlist();

  // CLOSE MOBILE MENU
  const closeMenu = () => {
    setMenuOpen(false);
  };

  // GLASS EFFECT WHEN SCROLLING
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // CALCULATE TOTAL PRICE
  const totalPrice = favorites.reduce(
    (total, product) => total + Number(product.price || 0),
    0
  );

  // WHATSAPP ORDER MESSAGE
  const orderMessage = encodeURIComponent(
    `Hello VELORA! 👋

I would like to order the following products from my favorites:

${favorites
  .map(
    (product, index) =>
      `${index + 1}. ${product.name}
Category: ${product.category || "General"}
Price: ${formatPrice(product.price)}`
  )
  .join("\n\n")}

━━━━━━━━━━━━━━━━━━
TOTAL AMOUNT: ${formatPrice(totalPrice)}
━━━━━━━━━━━━━━━━━━

Please confirm the availability of these products and let me know the next steps.

Thank you!`
  );

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${orderMessage}`;

  // CLOSE DRAWER WITH ESCAPE KEY
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setFavoritesOpen(false);
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // PREVENT BACKGROUND SCROLL WHEN DRAWER IS OPEN
  useEffect(() => {
    if (!favoritesOpen) return;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [favoritesOpen]);

  return (
    <>
      {/* =====================================
          NAVBAR
      ====================================== */}

      <header
        className={`navbar-wrapper ${scrolled ? "scrolled" : ""}`}
      >
        {/* ANNOUNCEMENT BAR */}
        <div className="announcement-bar">
          <p>Discover more. Shop smarter. Welcome to VELORA.</p>
        </div>

        {/* MAIN NAVBAR */}
        <nav className="navbar">

          {/* LOGO */}
          <Link
            to="/home"
            className="navbar-logo"
            onClick={closeMenu}
          >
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

            {/* FAVORITES BUTTON */}
            <button
              type="button"
              className="navbar-favorite-btn"
              onClick={() => {
                setFavoritesOpen(true);
                closeMenu();
              }}
              aria-label={`Open favorites, ${favoriteCount} saved products`}
              aria-expanded={favoritesOpen}
            >
              <span className="navbar-heart">
                {favoriteCount > 0 ? "♥" : "♡"}
              </span>

              {favoriteCount > 0 && (
                <span className="favorite-count">
                  {favoriteCount}
                </span>
              )}
            </button>

            {/* BECOME A SELLER */}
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

      {/* =====================================
          FAVORITES DRAWER
      ====================================== */}

      {favoritesOpen &&
        createPortal(
          <div
            className="favorites-overlay"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setFavoritesOpen(false);
              }
            }}
          >
            <aside
              className="favorites-drawer"
              role="dialog"
              aria-modal="true"
              aria-labelledby="favorites-title"
            >

              {/* DRAWER HEADER */}
              <div className="favorites-header">

                <div>
                  <span className="favorites-eyebrow">
                    YOUR COLLECTION
                  </span>

                  <h2 id="favorites-title">
                    My Favorites

                    <span className="favorites-heading-count">
                      {favoriteCount}
                    </span>
                  </h2>

                  <p>
                    Your favorite finds, all in one place.
                  </p>
                </div>

                <button
                  type="button"
                  className="favorites-close"
                  onClick={() => setFavoritesOpen(false)}
                  aria-label="Close favorites"
                >
                  &times;
                </button>

              </div>

              {/* DRAWER CONTENT */}
              <div className="favorites-content">

                {favorites.length === 0 ? (

                  /* EMPTY FAVORITES */
                  <div className="favorites-empty">

                    <div className="empty-heart">
                      ♡
                    </div>

                    <h3>Your favorites are waiting</h3>

                    <p>
                      You haven't saved any products yet.
                      Explore our marketplace and save something you love.
                    </p>

                    <Link
                      to="/products"
                      className="favorites-shop-btn"
                      onClick={() => setFavoritesOpen(false)}
                    >
                      Explore Marketplace
                      <span>↗</span>
                    </Link>

                  </div>

                ) : (

                  /* FAVORITE PRODUCTS */
                  <div className="favorites-list">

                    {favorites.map((product) => (

                      <article
                        className="favorite-product"
                        key={product.id}
                      >

                        {/* PRODUCT IMAGE */}
                        <div className="favorite-product-image">
                          <img
                            src={product.image}
                            alt={product.name}
                          />
                        </div>

                        {/* PRODUCT DETAILS */}
                        <div className="favorite-product-info">

                          <span className="favorite-product-category">
                            {product.category || "General"}
                          </span>

                          <h3>{product.name}</h3>

                          <strong>
                            {formatPrice(product.price)}
                          </strong>

                          <button
                            type="button"
                            className="favorite-remove-btn"
                            onClick={() => removeFavorite(product.id)}
                          >
                            Remove from favorites
                          </button>

                        </div>

                        {/* REMOVE ICON */}
                        <button
                          type="button"
                          className="favorite-remove-icon"
                          onClick={() => removeFavorite(product.id)}
                          aria-label={`Remove ${product.name} from favorites`}
                        >
                          &times;
                        </button>

                      </article>

                    ))}

                  </div>

                )}

              </div>

              {/* DRAWER FOOTER */}
              {favorites.length > 0 && (

                <div className="favorites-footer">

                  <div className="favorites-summary">

                    <div>
                      <span>Saved products</span>
                      <strong>{favoriteCount} items</strong>
                    </div>

                    <div>
                      <span>General price</span>

                      <strong className="favorites-total">
                        {formatPrice(totalPrice)}
                      </strong>
                    </div>

                  </div>

                  {/* WHATSAPP ORDER BUTTON */}
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="favorites-order-btn"
                  >
                    <span>Order Now on WhatsApp</span>
                    <span className="favorites-order-arrow">
                      ↗
                    </span>
                  </a>

                  <p className="favorites-footer-note">
                    All your selected products will be sent in one WhatsApp message.
                  </p>

                </div>

              )}

            </aside>
          </div>,
          document.body
        )}

    </>
  );
}

export default Navbar;