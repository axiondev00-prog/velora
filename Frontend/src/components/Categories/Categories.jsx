
import { Link } from "react-router-dom";
import "./Categories.css";

const categories = [
  {
    id: 1,
    name: "Fashion",
    description: "Discover your personal style",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&auto=format&fit=crop&q=85",
    link: "/categories/fashion",
  },
  {
    id: 2,
    name: "Electronics",
    description: "Technology for everyday life",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=900&auto=format&fit=crop&q=85",
    link: "/categories/electronics",
  },
  {
    id: 3,
    name: "Beauty & Fragrance",
    description: "Feel good, look beautiful",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=900&auto=format&fit=crop&q=85",
    link: "/categories/beauty",
  },
  {
    id: 4,
    name: "Cars",
    description: "Discover vehicles for every journey",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900&auto=format&fit=crop&q=85",
    link: "/categories/cars",
  },
  {
    id: 5,
    name: "Digital Services",
    description: "Professional digital solutions",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&auto=format&fit=crop&q=85",
    link: "/categories/digital-services",
  },
  {
    id: 6,
    name: "Real Estate",
    description: "Find properties and spaces",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&auto=format&fit=crop&q=85",
    link: "/categories/real-estate",
  },
];

function Categories() {
  return (
    <section className="categories-section" id="categories">
      <div className="categories-container">

        <div className="categories-heading">
          <div>
            <span className="categories-label">
              EXPLORE VELORA
            </span>

            <h2>
              Explore Our <span>Categories</span>
            </h2>

            <p>
              From everyday essentials to digital services,
              discover everything you need in one place.
            </p>
          </div>

          <Link to="/products" className="categories-view-all">
            Explore Marketplace
            <span>↗</span>
          </Link>
        </div>

        <div className="categories-grid">
          {categories.map((category) => (
            <Link
              to={category.link}
              className="category-card"
              key={category.id}
            >
              <img
                src={category.image}
                alt={category.name}
                className="category-image"
                loading="lazy"
              />

              <div className="category-overlay"></div>

              <div className="category-content">
                <div>
                  <span className="category-description">
                    {category.description}
                  </span>

                  <h3>{category.name}</h3>
                </div>

                <span className="category-arrow">↗</span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Categories;
