
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api
      .get("/products/")
      .then((res) => setProducts(res.data.slice(0, 4)))
      .catch(() => {});
  }, []);

  return (
    <div>
      <section className="bg-white border-bottom py-5">
        <div className="container text-center">
          <h1 className="display-5 fw-bold">Welcome to Eves Shop</h1>
          <p className="lead text-muted">Quality products delivered to your door.</p>
          <Link className="btn btn-brand btn-lg" to="/products">
            Shop now
          </Link>
        </div>
      </section>

      <section className="container py-5">
        <h2 className="mb-4">Latest products</h2>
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
    </div>
  );
}