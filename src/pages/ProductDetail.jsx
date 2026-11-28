
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";
import "../components/ProductFrames.css";

export default function ProductDetail() {
  const { slug } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError("");
    setQuantity(1);
    api
      .get(`/products/${slug}/`)
      .then((res) => setProduct(res.data))
      .catch((err) => {
        if (err.response && err.response.status === 404) {
          setError("We couldn't find that product.");
        } else {
          setError("Could not load this product. Please try again.");
        }
      })
      .finally(() => setLoading(false));
  }, [slug]);

  const handleAdd = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return <p className="container py-5">Loading...</p>;
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">{error}</div>
        <Link to="/products">Back to products</Link>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <Link to="/products" className="text-decoration-none">
        &larr; All products
      </Link>

      <div className="row g-4 mt-1">
        <div className="col-12 col-md-6">
          {product.image ? (
            <div className="detail-frame">
              <img src={product.image} alt={product.name} className="detail-img rounded" />
            </div>
          ) : (
            <div className="detail-img rounded bg-light d-flex align-items-center justify-content-center text-muted py-5">
              No image
            </div>
          )}
        </div>

        <div className="col-12 col-md-6">
          {product.category && <p className="text-muted mb-1">{product.category.name}</p>}
          <h1 className="h2">{product.name}</h1>
          <p className="fs-3 fw-bold">{formatPrice(product.selling_price)}</p>

          <p style={{ whiteSpace: "pre-line" }}>{product.description}</p>

          {product.is_available ? (
            <>
              <div className="d-flex align-items-center gap-3 mb-3">
                <span>Quantity</span>
                <div className="btn-group">
                  <button
                    className="btn btn-outline-primary"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  >
                    &minus;
                  </button>
                  <span className="btn btn-light disabled px-4">{quantity}</span>
                  <button
                    className="btn btn-outline-primary"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  >
                    +
                  </button>
                </div>
              </div>

              <button className="btn btn-primary btn-lg" onClick={handleAdd}>
                Add to cart
              </button>

              {added && (
                <div className="mt-3">
                  <span className="text-success me-3">Added to your cart.</span>
                  <Link to="/cart">View cart</Link>
                </div>
              )}
            </>
          ) : (
            <div className="alert alert-secondary">This product is currently unavailable.</div>
          )}
        </div>
      </div>
    </div>
  );
}