
import { useState } from "react";
import { createPortal } from "react-dom";
import { useWishlist } from "../../Context/WishlistContext";
import "./ProductCard.css";

// Your contact details
const WHATSAPP_NUMBER = "2348074113199";
const TELEGRAM_USERNAME = "yourusername";
const INSTAGRAM_USERNAME = "yourusername";

function ProductCard({ product }) {
  const [showDetails, setShowDetails] = useState(false);
  const [showOrderOptions, setShowOrderOptions] = useState(false);

  const { toggleFavorite, isFavorite } = useWishlist();

  const favorite = isFavorite(product.id);

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(price);

  // Product order message
  const orderMessage = encodeURIComponent(
    `Hello VELORA! I would like to order:\n\nProduct: ${product.name}\nPrice: ${formatPrice(product.price)}\n\nPlease provide more details.`
  );

  // Contact links
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${orderMessage}`;
  const telegramLink = `https://t.me/${TELEGRAM_USERNAME}`;
  const instagramLink = `https://www.instagram.com/${INSTAGRAM_USERNAME}/`;

  return (
    <>
      {/* =================================
          PRODUCT CARD
      ================================= */}

      <article className="product-card">

        <div className="product-image-wrapper">

          <button
            type="button"
            className="product-image-button"
            onClick={() => setShowDetails(true)}
            aria-label={`View ${product.name}`}
          >
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
              loading="lazy"
            />
          </button>

          {product.badge && (
            <span className="product-badge">
              {product.badge}
            </span>
          )}

          <button
            type="button"
            className={`product-wishlist ${favorite ? "active" : ""}`}
            onClick={() => toggleFavorite(product)}
            aria-label={
              favorite
                ? "Remove from wishlist"
                : "Add to wishlist"
            }
            aria-pressed={favorite}
          >
            {favorite ? "♥" : "♡"}
          </button>

        </div>

        <div className="product-info">

          <span className="product-category">
            {product.category}
          </span>

          <button
            type="button"
            className="product-name product-name-button"
            onClick={() => setShowDetails(true)}
          >
            {product.name}
          </button>

          <div className="product-rating">
            <span className="rating-star">★</span>
            <span>{product.rating}</span>

            <span className="rating-reviews">
              ({product.reviews} reviews)
            </span>
          </div>

          <div className="product-price">

            <span className="current-price">
              {formatPrice(product.price)}
            </span>

            {product.oldPrice && (
              <span className="old-price">
                {formatPrice(product.oldPrice)}
              </span>
            )}

          </div>

          <button
            type="button"
            className="add-to-cart-btn view-product-btn"
            onClick={() => setShowDetails(true)}
          >
            View Product
          </button>

        </div>
      </article>

      {/* =================================
          PRODUCT DETAILS POPUP
          RENDERED OUTSIDE THE CARD
      ================================= */}

      {showDetails &&
        createPortal(
          <div
            className="product-modal-overlay"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setShowDetails(false);
              }
            }}
          >

            <div
              className="product-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby={`product-modal-title-${product.id}`}
            >

              <button
                type="button"
                className="product-modal-close"
                onClick={() => setShowDetails(false)}
                aria-label="Close product details"
              >
                &times;
              </button>

              {/* Product Image */}

              <div className="product-modal-image">

                <img
                  src={product.image}
                  alt={product.name}
                />

                {product.badge && (
                  <span className="product-badge">
                    {product.badge}
                  </span>
                )}

              </div>

              {/* Product Information */}

              <div className="product-modal-info">

                <span className="product-category">
                  {product.category}
                </span>

                <h2 id={`product-modal-title-${product.id}`}>
                  {product.name}
                </h2>

                <div className="product-rating">
                  <span className="rating-star">★</span>
                  <span>{product.rating}</span>

                  <span className="rating-reviews">
                    ({product.reviews} reviews)
                  </span>
                </div>

                <div className="product-modal-price">

                  <strong>
                    {formatPrice(product.price)}
                  </strong>

                  {product.oldPrice && (
                    <span>
                      {formatPrice(product.oldPrice)}
                    </span>
                  )}

                </div>

                <div className="product-modal-description">

                  <h3>Product Description</h3>

                  <p>
                    {product.description ||
                      `Discover the ${product.name} at VELORA. Contact us directly to confirm availability and get more information about this product.`}
                  </p>

                </div>

                {/* Wishlist Button */}

                <button
                  type="button"
                  className={`modal-favorite-btn ${
                    favorite ? "active" : ""
                  }`}
                  onClick={() => toggleFavorite(product)}
                >
                  {favorite
                    ? "♥ Saved to Favorites"
                    : "♡ Add to Favorites"}
                </button>

                {/* Order Button */}

                <button
                  type="button"
                  className="product-order-btn"
                  onClick={() => setShowOrderOptions(true)}
                >
                  Order Now <span>↗</span>
                </button>

                <p className="product-order-note">
                  Choose your preferred platform to place your order.
                </p>

              </div>

            </div>

          </div>,
          document.body
        )}

      {/* =================================
          ORDER OPTIONS POPUP
      ================================= */}

      {showOrderOptions &&
        createPortal(
          <div
            className="order-options-overlay"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setShowOrderOptions(false);
              }
            }}
          >

            <div
              className="order-options-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby={`order-options-title-${product.id}`}
            >

              <button
                type="button"
                className="order-options-close"
                onClick={() => setShowOrderOptions(false)}
                aria-label="Close order options"
              >
                &times;
              </button>

              <span className="order-options-label">
                PLACE YOUR ORDER
              </span>

              <h2 id={`order-options-title-${product.id}`}>
                How would you like to order?
              </h2>

              <p className="order-options-description">
                Choose your preferred platform to contact VELORA about{" "}
                <strong>{product.name}</strong>.
              </p>

              {/* WhatsApp */}

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="order-option whatsapp-option"
              >

                <span className="order-option-icon">
                  ☏
                </span>

                <span className="order-option-text">
                  <strong>WhatsApp</strong>
                  <small>Chat with us directly</small>
                </span>

                <span className="order-option-arrow">
                  ↗
                </span>

              </a>

              {/* Telegram */}

              <a
                href={telegramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="order-option telegram-option"
              >

                <span className="order-option-icon">
                  ➤
                </span>

                <span className="order-option-text">
                  <strong>Telegram</strong>
                  <small>Contact us on Telegram</small>
                </span>

                <span className="order-option-arrow">
                  ↗
                </span>

              </a>

              {/* Instagram */}

              <a
                href={instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="order-option instagram-option"
              >

                <span className="order-option-icon">
                  ◎
                </span>

                <span className="order-option-text">
                  <strong>Instagram</strong>
                  <small>Send us a direct message</small>
                </span>

                <span className="order-option-arrow">
                  ↗
                </span>

              </a>

              <button
                type="button"
                className="order-back-btn"
                onClick={() => setShowOrderOptions(false)}
              >
                Back to product
              </button>

            </div>

          </div>,
          document.body
        )}

    </>
  );
}

export default ProductCard;