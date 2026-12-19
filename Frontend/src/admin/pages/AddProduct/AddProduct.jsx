import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddProduct.css";

const categoryOptions = {
  Fashion: [
    "Men's Clothing",
    "Women's Clothing",
    "Shoes",
    "Bags",
    "Watches",
    "Accessories",
  ],
  Electronics: [
    "Phones",
    "Laptops",
    "Tablets",
    "Headphones",
    "Smartwatches",
    "Accessories",
  ],
  "Beauty & Fragrance": [
    "Perfumes",
    "Skincare",
    "Makeup",
    "Haircare",
    "Bodycare",
  ],
  Cars: [
    "Cars for Sale",
    "SUVs",
    "Luxury Cars",
    "Trucks & Vans",
    "Motorcycles",
    "Car Accessories",
    "Car Parts",
  ],
  "Digital Services": [
    "Web Development",
    "UI/UX Design",
    "Graphics Design",
    "Video Editing",
    "Digital Products",
    "Other Digital Services",
  ],
  "Real Estate": [
    "Houses for Sale",
    "Houses for Rent",
    "Land for Sale",
    "Apartments",
    "Commercial Properties",
    "Luxury Properties",
  ],
};

function AddProduct() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    subcategory: "",
    price: "",
    oldPrice: "",
    description: "",
    available: true,
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "category" ? { subcategory: "" } : {}),
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!image) {
      alert("Please upload a product image.");
      return;
    }

    // This is currently a frontend demonstration.
    // We'll connect it to the backend later.

    console.log("Product details:", formData);
    console.log("Product image:", image);

    alert("Product details captured successfully!");

    navigate("/admin/products");
  };

  return (
    <div className="add-product-page">
      <div className="add-product-heading">
        <div>
          <span className="admin-breadcrumb">
            VELORA / PRODUCTS / ADD PRODUCT
          </span>
          <h1>Add New Product</h1>
          <p>Add a new listing to your VELORA marketplace.</p>
        </div>

        <button
          type="button"
          className="add-product-back"
          onClick={() => navigate("/admin/products")}
        >
          ← Back to Products
        </button>
      </div>

      <form className="add-product-form" onSubmit={handleSubmit}>
        <div className="add-product-main">
          <section className="add-product-card">
            <div className="add-product-section-heading">
              <h2>Product Information</h2>
              <p>Enter the basic details of your listing.</p>
            </div>

            <div className="add-product-field">
              <label>Product Name *</label>
              <input
                type="text"
                name="name"
                placeholder="e.g. iPhone 17 Pro Max"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="add-product-two-columns">
              <div className="add-product-field">
                <label>Main Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select category</option>
                  {Object.keys(categoryOptions).map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="add-product-field">
                <label>Subcategory *</label>
                <select
                  name="subcategory"
                  value={formData.subcategory}
                  onChange={handleChange}
                  disabled={!formData.category}
                  required
                >
                  <option value="">Select subcategory</option>
                  {(
                    categoryOptions[formData.category] || []
                  ).map((subcategory) => (
                    <option key={subcategory} value={subcategory}>
                      {subcategory}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="add-product-field">
              <label>Description *</label>
              <textarea
                name="description"
                placeholder="Describe this product..."
                rows="6"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>
          </section>

          <section className="add-product-card">
            <div className="add-product-section-heading">
              <h2>Pricing</h2>
              <p>Set the listing price.</p>
            </div>

            <div className="add-product-two-columns">
              <div className="add-product-field">
                <label>Current Price (₦) *</label>
                <input
                  type="number"
                  name="price"
                  min="0"
                  placeholder="150000"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="add-product-field">
                <label>Old Price (₦)</label>
                <input
                  type="number"
                  name="oldPrice"
                  min="0"
                  placeholder="180000"
                  value={formData.oldPrice}
                  onChange={handleChange}
                />
              </div>
            </div>
          </section>
        </div>

        <div className="add-product-side">
          <section className="add-product-card">
            <div className="add-product-section-heading">
              <h2>Product Image</h2>
              <p>Upload a clear product photo.</p>
            </div>

            <label className="add-product-upload">
              {preview ? (
                <img src={preview} alt="Product preview" />
              ) : (
                <>
                  <span className="add-product-upload-icon">＋</span>
                  <strong>Click to upload image</strong>
                  <small>PNG, JPG or WEBP</small>
                </>
              )}

              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleImageChange}
                hidden
              />
            </label>

            {preview && (
              <button
                type="button"
                className="add-product-remove-image"
                onClick={() => {
                  setImage(null);
                  setPreview("");
                }}
              >
                Remove image
              </button>
            )}
          </section>

          <section className="add-product-card">
            <div className="add-product-section-heading">
              <h2>Availability</h2>
              <p>Choose whether customers can see this listing as available.</p>
            </div>

            <label className="add-product-toggle">
              <span>
                <strong>Available</strong>
                <small>Customers can place orders.</small>
              </span>

              <input
                type="checkbox"
                checked={formData.available}
                onChange={(e) =>
                  setFormData((previous) => ({
                    ...previous,
                    available: e.target.checked,
                  }))
                }
              />
            </label>
          </section>

          <button type="submit" className="add-product-submit">
            Save Product →
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddProduct;