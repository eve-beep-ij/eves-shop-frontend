
import { useRef, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";

const STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno",
  "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT Abuja", "Gombe",
  "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos",
  "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto",
  "Taraba", "Yobe", "Zamfara",
];

// Turns whatever Django sends back into a plain list of messages.
function collectMessages(data) {
  if (!data) return [];
  if (typeof data === "string") return [data];
  if (Array.isArray(data)) return data.flatMap(collectMessages);
  if (typeof data === "object") return Object.values(data).flatMap(collectMessages);
  return [];
}

function readErrors(err) {
  if (!err.response) {
    return ["Can't reach the server. Check your connection and try again."];
  }
  const messages = collectMessages(err.response.data).map((message) =>
    message.includes("Invalid pk") || message.includes("does not exist")
      ? "One of the items in your cart is no longer available. Remove it from your cart and try again."
      : message
  );
  if (messages.length === 0) {
    return ["Something went wrong. Please try again."];
  }
  return [...new Set(messages)];
}

export default function Checkout() {
  const { user, logout } = useAuth();
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();
  const placed = useRef(false);

  const [form, setForm] = useState({
    full_name: [user?.first_name, user?.last_name].filter(Boolean).join(" "),
    phone: "",
    address: "",
    city: "",
    state: "Lagos",
  });
  const [errors, setErrors] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  // An empty cart has nothing to check out (unless the order was just placed).
  if (items.length === 0 && !placed.current) {
    return <Navigate to="/cart" replace />;
  }

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);

    const phoneDigits = form.phone.replace(/\D/g, "");
    if (!form.full_name.trim() || !form.address.trim() || !form.city.trim()) {
      setErrors(["Fill in your name, address and city."]);
      return;
    }
    if (phoneDigits.length < 10) {
      setErrors(["Enter a phone number with at least 10 digits."]);
      return;
    }

    setSubmitting(true);
    let redirecting = false;
    try {
      const res = await api.post("/orders/", {
        full_name: form.full_name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        state: form.state,
        items: items.map((item) => ({
          product: item.product.id,
          quantity: item.quantity,
        })),
      });
      const order = res.data;
      placed.current = true;
      clearCart();

      try {
        // Ask Django for a Paystack payment link, then send the customer there.
        const payRes = await api.post(`/orders/${order.id}/pay/`);
        redirecting = true;
        window.location.href = payRes.data.authorization_url;
      } catch (payErr) {
        // The order is saved but we could not start the payment.
        navigate(`/order-success/${order.id}`, { replace: true });
      }
    } catch (err) {
      if (err.response && err.response.status === 401) {
        // Login expired, so the protected route sends the customer to log in again.
        logout();
        return;
      }
      setErrors(readErrors(err));
    } finally {
      if (!redirecting) setSubmitting(false);
    }
  };

  return (
    <div className="container py-4">
      <h1 className="mb-4">Checkout</h1>

      <div className="row g-4">
        <div className="col-12 col-lg-7">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h2 className="h5 mb-3">Delivery details</h2>

              {errors.length > 0 && (
                <div className="alert alert-danger">
                  {errors.map((message, index) => (
                    <div key={index}>{message}</div>
                  ))}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label" htmlFor="full_name">
                      Full name
                    </label>
                    <input
                      id="full_name"
                      className="form-control"
                      value={form.full_name}
                      onChange={update("full_name")}
                      autoComplete="name"
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label" htmlFor="phone">
                      Phone number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      className="form-control"
                      placeholder="08012345678"
                      value={form.phone}
                      onChange={update("phone")}
                      autoComplete="tel"
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label" htmlFor="address">
                      Delivery address
                    </label>
                    <textarea
                      id="address"
                      className="form-control"
                      rows="3"
                      value={form.address}
                      onChange={update("address")}
                      autoComplete="street-address"
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label" htmlFor="city">
                      City or town
                    </label>
                    <input
                      id="city"
                      className="form-control"
                      value={form.city}
                      onChange={update("city")}
                      autoComplete="address-level2"
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label" htmlFor="state">
                      State
                    </label>
                    <select
                      id="state"
                      className="form-select"
                      value={form.state}
                      onChange={update("state")}
                    >
                      {STATES.map((name) => (
                        <option key={name} value={name}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button className="btn btn-primary btn-lg w-100 mt-4" type="submit" disabled={submitting}>
                  {submitting ? "Please wait..." : "Place order and pay"}
                </button>
                <p className="text-muted small mt-2 mb-0">
                  You will be taken to Paystack to pay securely.
                </p>
              </form>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-5">
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="h5 mb-3">Order summary</h2>

              {items.map(({ product, quantity }) => (
                <div className="d-flex justify-content-between mb-2" key={product.id}>
                  <span>
                    {product.name} <span className="text-muted">x {quantity}</span>
                  </span>
                  <span>{formatPrice(Number(product.selling_price) * quantity)}</span>
                </div>
              ))}

              <hr />
              <div className="d-flex justify-content-between">
                <strong>Total</strong>
                <strong>{formatPrice(total)}</strong>
              </div>

              <Link className="d-block mt-3" to="/cart">
                Change your cart
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}