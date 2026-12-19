
import { useState } from "react";
import { Link } from "react-router-dom";
import productsData from "../../../data/product";
import "./Products.css";

function Products() {
  const [products, setProducts] = useState(productsData);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");

  const categories = [
    "All",
    "Fashion",
    "Electronics",
    "Beauty & Fragrance",
    "Cars",
    "Digital Services",
    "Real Estate",
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    const matchesStatus =
      status === "All" ||
      (status === "Available" && product.available !== false) ||
      (status === "Unavailable" && product.available === false);

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const toggleAvailability = (id) => {
    setProducts((currentProducts) =>
      currentProducts.map((product) =>
        product.id === id
          ? { ...product, available: product.available === false }
          : product
      )
    );
  };

  const deleteProduct = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    setProducts((currentProducts) =>
      currentProducts.filter((product) => product.id !== id)
    );
  };

  return (
    <div className="admin-products-page">
      <div className="products-page-heading">
        <div>
          <span className="admin-page-eyebrow">STORE MANAGEMENT</span>
          <h1>Products</h1>
          <p>Manage and organize all your store listings.</p>
        </div>

        <Link to="/admin/products/add" className="add-product-button">
          <span>＋</span> Add New Product
        </Link>
      </div>

      <div className="products-summary">
        <div>
          <span>Total Products</span>
          <strong>{products.length}</strong>
        </div>

        <div>
          <span>Available</span>
          <strong>
            {products.filter((p) => p.available !== false).length}
          </strong>
        </div>

        <div>
          <span>Unavailable</span>
          <strong>
            {products.filter((p) => p.available === false).length}
          </strong>
        </div>
      </div>

      <div className="products-toolbar">
        <div className="products-search">
          <span>⌕</span>
          <input
            type="search"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Available">Available</option>
          <option value="Unavailable">Unavailable</option>
        </select>
      </div>

      <div className="products-table-container">
        <div className="products-table-heading">
          <div>
            <h3>All Products</h3>
            <p>{filteredProducts.length} products found</p>
          </div>
          <span className="table-heading-label">PRODUCT CATALOGUE</span>
        </div>

        <div className="products-table-scroll">
          <table className="admin-products-table">
            <thead>
              <tr>
                <th>PRODUCT</th>
                <th>CATEGORY</th>
                <th>PRICE</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="admin-product-info">
                      <img
                        src={product.image}
                        alt={product.name}
                      />
                      <div>
                        <strong>{product.name}</strong>
                        <small>Product #{product.id}</small>
                      </div>
                    </div>
                  </td>

                  <td>{product.category}</td>

                  <td className="admin-product-price">
                    ₦{Number(product.price).toLocaleString("en-NG")}
                  </td>

                  <td>
                    <span
                      className={`product-status ${
                        product.available === false
                          ? "status-unavailable"
                          : "status-available"
                      }`}
                    >
                      {product.available === false
                        ? "Unavailable"
                        : "Available"}
                    </span>
                  </td>

                  <td>
                    <div className="product-actions">
                      <button
                        type="button"
                        title="Toggle availability"
                        onClick={() => toggleAvailability(product.id)}
                      >
                        {product.available === false ? "✓" : "◷"}
                      </button>

                      <button
                        type="button"
                        title="Delete product"
                        className="delete-product-button"
                        onClick={() => deleteProduct(product.id)}
                      >
                        ×
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredProducts.length === 0 && (
            <div className="empty-products">
              <span>▣</span>
              <h3>No products found</h3>
              <p>Try changing your search or filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Products;
