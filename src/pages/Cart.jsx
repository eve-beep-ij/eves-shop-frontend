import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";

export default function Cart() {
  const { items, updateQuantity, removeFromCart, clearCart, total } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="container py-5 text-center">
        <h1 className="h3">Your cart is empty</h1>
        <p className="text-muted">Find something you like and add it to your cart.</p>
        <Link className="btn btn-brand" to="/products">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h1 className="mb-4">Your cart</h1>

      <div className="row g-4">
        <div className="col-12 col-lg-8">
          {items.map(({ product, quantity }) => (
            <div className="card shadow-sm mb-3" key={product.id}>
              <div className="card-body">
                <div className="row align-items-center g-3">
                  <div className="col-3 col-md-2">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="img-fluid rounded"
                        style={{ aspectRatio: "1 / 1", objectFit: "cover" }}
                      />
                    ) : (
                      <div className="bg-light rounded" style={{ aspectRatio: "1 / 1" }} />
                    )}
                  </div>

                  <div className="col-9 col-md-4">
                    <Link
                      className="text-decoration-none text-dark fw-semibold"
                      to={`/products/${product.slug}`}
                    >
                      {product.name}
                    </Link>
                    <div className="text-muted">{formatPrice(product.selling_price)}</div>
                  </div>

                  <div className="col-7 col-md-3">
                    <div className="btn-group btn-group-sm">
                      <button
                        className="btn btn-outline-primary"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                      >
                        &minus;
                      </button>
                      <span className="btn btn-light disabled px-3">{quantity}</span>
                      <button
                        className="btn btn-outline-primary"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="col-5 col-md-3 text-end">
                    <div className="fw-bold">
                      {formatPrice(Number(product.selling_price) * quantity)}
                    </div>
                    <button
                      className="btn btn-link btn-sm text-danger p-0"
                      onClick={() => removeFromCart(product.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <button className="btn btn-link text-danger p-0" onClick={clearCart}>
            Empty cart
          </button>
        </div>

        <div className="col-12 col-lg-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="h5">Order summary</h2>
              <div className="d-flex justify-content-between my-3">
                <span>Total</span>
                <strong>{formatPrice(total)}</strong>
              </div>
              <p className="text-muted small">You'll enter your delivery details at checkout.</p>
              <button className="btn btn-primary w-100" onClick={() => navigate("/checkout")}>
                Proceed to checkout
              </button>
              <Link className="d-block text-center mt-3" to="/products">
                Continue shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}