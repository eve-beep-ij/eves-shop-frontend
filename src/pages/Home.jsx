
import { useEffect, useState } from "react";
import api from "../api";
import ProductCard from "../components/ProductCard";
import Hero from "../components/Hero";
import CategoryChips from "../components/CategoryChips";
import HowItWorks from "../components/HowItWorks";
import TrustRow from "../components/TrustRow";
import ShopByCategory from "../components/ShopByCategory";
import "../components/ProductFrames.css";
import "./HomeLayout.css";

export default function Home() {
  const [allProducts, setAllProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const products = allProducts.slice(0, 4);

  useEffect(() => {
    api
      .get("/products/")
      .then((res) => setAllProducts(res.data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    api
      .get("/products/categories/")
      .then((res) =>
        setCategories(Array.isArray(res.data) ? res.data : res.data.results || [])
      )
      .catch(() => {});
  }, []);

  return (
    <div>
      <Hero product={allProducts[0]} />
      <CategoryChips categories={categories} />

      <section className="container py-5 framed">
        <h2 className="mb-4">Best selling products</h2>
        {products.length === 0 ? (
          <p className="text-muted">No products yet.</p>
        ) : (
          <div className="row g-4">
            {products.map((product) => (
              <div className="col-12 col-sm-6 col-lg-3" key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </section>

      <HowItWorks />
      <TrustRow />
      <ShopByCategory categories={categories} products={allProducts} />
    </div>
  );
}