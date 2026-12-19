import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import Categories from "../../components/Categories/Categories";
import ProductGrid from "../../components/ProductGrid/ProductGrid";
import Newsletter from "../../components/Newsletter/Newsletter";
import Footer from "../../components/Footer/Footer";
import ScrollReveal from "../../components/ScrollReveal/ScrollReveal";

import products from "../../data/product";

import "./Home.css";

function Home() {
  const handleAddToCart = (product) => {
    console.log("Product added to cart:", product);
    alert(`${product.name} added to cart!`);
  };

  return (
    <>
      <Navbar />

      <main className="velora-home">
        <ScrollReveal direction="up">
          <Hero />
        </ScrollReveal>

        <section className="velora-value-strip" aria-label="How Velora works">
          <div><span>01</span><strong>Discover</strong><p>Explore a wide range of listings.</p></div>
          <div><span>02</span><strong>Explore</strong><p>Compare options that suit your needs.</p></div>
          <div><span>03</span><strong>Connect</strong><p>Reach out to sellers directly.</p></div>
        </section>

        <ScrollReveal direction="up">
          <Categories />
        </ScrollReveal>

        <ScrollReveal direction="up">
          <ProductGrid
            title="Trending Products"
            subtitle="Explore products customers are loving right now."
            products={products}
            onAddToCart={handleAddToCart}
            layout="horizontal"
          />
        </ScrollReveal>

        <ScrollReveal direction="up">
          <Newsletter />
        </ScrollReveal>
      </main>

      <Footer />
    </>
  );
}

export default Home;
