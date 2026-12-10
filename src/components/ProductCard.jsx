
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  // true if the product name has the word "watch" in it (Wristwatch, Watch, etc.)
  const isWatch = product.name.toLowerCase().includes("watch");

  return (
    <div className="card h-100 shadow-sm">
      <Link to={`/products/${product.slug}`}>
        {product.image ? (
          <img
            src={product.image}
            className={`card-img-top product-img ${isWatch ? "watch-img" : ""}`}
            alt={product.name}
          />
        ) : (
          <div className="card-img-top product-img bg-light d-flex align-items-center justify-content-center text-muted">
            No image
          </div>
        )}
      </Link>

      <div className="card-body d-flex flex-column">
        {product.category && <small className="text-muted">{product.category.name}</small>}
        <h5 className="card-title">
          <Link className="text-decoration-none text-dark" to={`/products/${product.slug}`}>
            {product.name}
          </Link>
        </h5>
        <p className="fw-bold mt-auto mb-2">{formatPrice(product.selling_price)}</p>
        <button className="btn btn-primary" onClick={() => addToCart(product)}>
          Add to cart
        </button>
      </div>
    </div>
  );
}