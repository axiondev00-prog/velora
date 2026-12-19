
import { Link, useParams } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import categories from "../../data/Categories";
import "./Categories.css";

function CategoryPage() {
  const { categorySlug } = useParams();

  const category = categories.find(
    (item) => item.slug === categorySlug
  );

  if (!category) {
    return (
      <>
        <Navbar />
        <div className="category-not-found">
          <h2>Category Not Found</h2>
          <p>Sorry, this category does not exist.</p>
          <Link to="/home">Back to Home</Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="category-page">
        <div className="category-page-container">

          {/* BREADCRUMB */}

          <div className="category-breadcrumb">
            <Link to="/home">Home</Link>
            <span>/</span>
            <span>{category.name}</span>
          </div>

          {/* CATEGORY HEADER */}

          <section className="category-page-header">
            <span className="category-page-label">
              EXPLORE VELORA
            </span>

            <div className="category-page-title">
              <span className="category-main-icon">
                {category.icon}
              </span>

              <h1>{category.name}</h1>
            </div>

            <p>{category.description}</p>
          </section>

          {/* SUBCATEGORIES */}

          <section className="subcategory-section">
            <div className="subcategory-heading">
              <div>
                <span>DISCOVER MORE</span>
                <h2>Explore Subcategories</h2>
              </div>

              <p>
                Choose what you're looking for.
              </p>
            </div>

            <div className="subcategory-grid">
              {category.subcategories.map((subcategory) => (
                <Link
                  to={`/products?category=${category.slug}&subcategory=${subcategory.slug}`}
                  className="subcategory-card"
                  key={subcategory.slug}
                >
                  <div className="subcategory-icon">
                    {subcategory.icon}
                  </div>

                  <div className="subcategory-info">
                    <h3>{subcategory.name}</h3>
                    <span>Explore collection ↗</span>
                  </div>

                  <span className="subcategory-arrow">↗</span>
                </Link>
              ))}
            </div>
          </section>

          {/* BACK TO CATEGORIES */}

          <div className="category-back">
            <Link to="/home">
              ← Back to all categories
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}

export default CategoryPage;
