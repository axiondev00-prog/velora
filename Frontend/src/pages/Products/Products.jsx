
import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import ProductCard from "../../components/ProductCard/ProductCard";
import products from "../../data/product";
import categories from "../../data/Categories";
import "./Products.css";

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  const [sort, setSort] = useState("featured");

  const selectedCategory = searchParams.get("category") || "";
  const selectedSubcategory = searchParams.get("subcategory") || "";

  const activeCategory = categories.find(
    (category) => category.slug === selectedCategory
  );

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategory) {
      result = result.filter(
        (product) => product.categorySlug === selectedCategory
      );
    }

    if (selectedSubcategory) {
      result = result.filter(
        (product) => product.subcategorySlug === selectedSubcategory
      );
    }

    if (search.trim()) {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [selectedCategory, selectedSubcategory, search, sort]);

  const handleCategoryChange = (value) => {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set("category", value);
    } else {
      params.delete("category");
    }

    params.delete("subcategory");
    setSearchParams(params);
  };

  const handleSubcategoryChange = (value) => {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set("subcategory", value);
    } else {
      params.delete("subcategory");
    }

    setSearchParams(params);
  };

  const clearFilters = () => {
    setSearch("");
    setSort("featured");
    setSearchParams({});
  };

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(price);

  return (
    <>
      <Navbar />

      <main className="products-page">
        <div className="products-container">

          <div className="products-breadcrumb">
            <Link to="/home">Home</Link>
            <span>/</span>
            <span>Marketplace</span>
            {activeCategory && (
              <>
                <span>/</span>
                <span>{activeCategory.name}</span>
              </>
            )}
          </div>

          <section className="products-heading">
            <span className="products-label">THE VELORA COLLECTION</span>

            <h1>
              {activeCategory
                ? activeCategory.name
                : "Explore the Marketplace"}
            </h1>

            <p>
              Discover quality products, trusted services and
              exciting opportunities — all in one place.
            </p>
          </section>

          <section className="products-toolbar">


            <div className="products-filters">
              <select
                value={selectedCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
              >
                <option value="">All Categories</option>

                {categories.map((category) => (
                  <option key={category.id} value={category.slug}>
                    {category.name}
                  </option>
                ))}
              </select>

              <select
                value={selectedSubcategory}
                onChange={(e) =>
                  handleSubcategoryChange(e.target.value)
                }
                disabled={!activeCategory}
              >
                <option value="">All Subcategories</option>

                {activeCategory?.subcategories.map((subcategory) => (
                  <option
                    key={subcategory.slug}
                    value={subcategory.slug}
                  >
                    {subcategory.name}
                  </option>
                ))}
              </select>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>

          </section>

          <div className="products-results">
            <p>
              Showing <strong>{filteredProducts.length}</strong> listings
            </p>

            {(selectedCategory || selectedSubcategory || search) && (
              <button onClick={clearFilters}>
                Clear filters ×
              </button>
            )}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          ) : (
            <div className="products-empty">
              <span>⌕</span>
              <h2>No listings found</h2>
              <p>
                Try another search or clear your filters to see
                more listings.
              </p>
              <button onClick={clearFilters}>
                Clear filters
              </button>
            </div>
          )}

        </div>
      </main>

      <Footer />
    </>
  );
}

export default Products;
