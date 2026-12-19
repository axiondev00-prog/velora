
import { useState } from "react";
import "./Categories.css";

const initialCategories = [
  { id: 1, name: "Fashion", subcategories: 6, icon: "👗" },
  { id: 2, name: "Electronics", subcategories: 6, icon: "📱" },
  { id: 3, name: "Beauty & Fragrance", subcategories: 5, icon: "✨" },
  { id: 4, name: "Cars", subcategories: 7, icon: "🚗" },
  { id: 5, name: "Digital Services", subcategories: 6, icon: "💻" },
  { id: 6, name: "Real Estate", subcategories: 6, icon: "🏠" },
];

function Categories() {
  const [categories, setCategories] = useState(initialCategories);
  const [categoryName, setCategoryName] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();

    if (!categoryName.trim()) return;

    const newCategory = {
      id: Date.now(),
      name: categoryName.trim(),
      subcategories: 0,
      icon: "📦",
    };

    setCategories((previous) => [...previous, newCategory]);
    setCategoryName("");
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (confirmed) {
      setCategories((previous) =>
        previous.filter((category) => category.id !== id)
      );
    }
  };

  return (
    <div className="admin-categories">
      <div className="categories-heading">
        <div>
          <span>VELORA / CATEGORIES</span>
          <h1>Categories</h1>
          <p>Organize the products and services on your marketplace.</p>
        </div>
      </div>

      <form className="category-add-form" onSubmit={handleAdd}>
        <div>
          <h3>Add New Category</h3>
          <p>Create a category for your marketplace.</p>
        </div>

        <input
          type="text"
          placeholder="Enter category name"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
          required
        />

        <button type="submit">+ Add Category</button>
      </form>

      <div className="category-list-heading">
        <h2>All Categories</h2>
        <span>{categories.length} categories</span>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <div className="category-admin-card" key={category.id}>
            <div className="category-admin-top">
              <div className="category-admin-icon">
                {category.icon}
              </div>

              <button
                type="button"
                onClick={() => handleDelete(category.id)}
                aria-label={`Delete ${category.name}`}
              >
                ×
              </button>
            </div>

            <h3>{category.name}</h3>
            <p>{category.subcategories} subcategories</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;
