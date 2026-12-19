
import ProductCard from "../ProductCard/ProductCard";
import "./ProductGrid.css";

function ProductGrid({
  title = "Featured Products",
  subtitle = "Discover our handpicked collection",
  products = [],
  onAddToCart,
  layout = "grid",
}) {
  const isHorizontal = layout === "horizontal";

  return (
    <section className="product-grid-section">
      <div className="product-grid-container">

        <div className="product-grid-heading">
          <div>
            <span className="product-grid-label">
              VELORA COLLECTION
            </span>

            <h2>{title}</h2>

            <p>{subtitle}</p>
          </div>
        </div>

        {products.length > 0 ? (
          <div
            className={`products-grid ${
              isHorizontal ? "products-grid-horizontal" : ""
            }`}
            aria-label={title}
            tabIndex={isHorizontal ? 0 : undefined}
          >
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        ) : (
          <p className="no-products">
            No products available right now.
          </p>
        )}

      </div>
    </section>
  );
}

export default ProductGrid;
