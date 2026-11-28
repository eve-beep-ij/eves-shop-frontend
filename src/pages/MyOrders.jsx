
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import StatusBadge from "../components/StatusBadge";
import { formatPrice } from "../utils/formatPrice";

function formatDate(value) {
  return new Date(value).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [payingId, setPayingId] = useState(null);
  const [payError, setPayError] = useState("");

  useEffect(() => {
    api
      .get("/orders/")
      .then((res) => setOrders(res.data))
      .catch(() => setError("Could not load your orders. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  const handlePay = async (orderId) => {
    setPayError("");
    setPayingId(orderId);
    try {
      const res = await api.post(`/orders/${orderId}/pay/`);
      window.location.href = res.data.authorization_url;
    } catch (err) {
      setPayError(
        err.response?.data?.detail || "Could not start the payment. Please try again."
      );
      setPayingId(null);
    }
  };

  if (loading) {
    return <p className="container py-5">Loading...</p>;
  }

  return (
    <div className="container py-4">
      <h1 className="mb-4">My orders</h1>

      {error && <div className="alert alert-danger">{error}</div>}
      {payError && <div className="alert alert-danger">{payError}</div>}

      {!error && orders.length === 0 && (
        <div className="text-center py-5">
          <h2 className="h5">You haven't placed an order yet</h2>
          <p className="text-muted">When you do, it will show up here.</p>
          <Link className="btn btn-brand" to="/products">
            Browse products
          </Link>
        </div>
      )}

      {orders.map((order) => {
        const paid = order.payment_status === "paid";
        const canPay =
          Boolean(order.payment_status) && !paid && order.status !== "cancelled";

        return (
          <div className="card shadow-sm mb-3" key={order.id}>
            <div className="card-body">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                <div>
                  <strong>Order #{order.id}</strong>
                  <span className="text-muted ms-2">{formatDate(order.created_at)}</span>
                </div>
                <div className="d-flex gap-2 align-items-center">
                  {order.payment_status && (
                    <span className={`badge ${paid ? "text-bg-success" : "text-bg-warning"}`}>
                      {paid ? "Paid" : "Not paid"}
                    </span>
                  )}
                  <StatusBadge status={order.status} />
                </div>
              </div>

              {order.items.map((item) => (
                <div className="d-flex justify-content-between mb-1" key={item.id}>
                  <span>
                    {item.product_name} <span className="text-muted">x {item.quantity}</span>
                  </span>
                  <span>{formatPrice(item.line_total)}</span>
                </div>
              ))}

              <hr />
              <div className="d-flex justify-content-between">
                <strong>Total</strong>
                <strong>{formatPrice(order.total)}</strong>
              </div>

              {canPay && (
                <button
                  className="btn btn-primary mt-3"
                  onClick={() => handlePay(order.id)}
                  disabled={payingId === order.id}
                >
                  {payingId === order.id ? "Please wait..." : "Pay now"}
                </button>
              )}

              {order.tracking_number && (
                <p className="mt-3 mb-0">
                  Tracking number: <strong>{order.tracking_number}</strong>
                </p>
              )}

              <p className="text-muted small mt-3 mb-0">
                Delivering to {order.address}, {order.city}, {order.state}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}