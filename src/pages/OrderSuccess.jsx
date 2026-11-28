
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api";
import StatusBadge from "../components/StatusBadge";
import { formatPrice } from "../utils/formatPrice";

export default function OrderSuccess() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    api
      .get(`/orders/${id}/`)
      .then((res) => setOrder(res.data))
      .catch((err) => {
        if (err.response && err.response.status === 404) {
          setError("We couldn't find that order.");
        } else {
          setError("Could not load your order. Please try again.");
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handlePay = async () => {
    setPayError("");
    setPaying(true);
    try {
      const res = await api.post(`/orders/${id}/pay/`);
      window.location.href = res.data.authorization_url;
    } catch (err) {
      setPayError(
        err.response?.data?.detail || "Could not start the payment. Please try again."
      );
      setPaying(false);
    }
  };

  if (loading) {
    return <p className="container py-5">Loading...</p>;
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">{error}</div>
        <Link to="/my-orders">Go to your orders</Link>
      </div>
    );
  }

  const paid = order.payment_status === "paid";
  const waiting = Boolean(order.payment_status) && !paid;

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-7">
          <div className="text-center mb-4">
            <h1 className="h2">
              {paid
                ? "Payment received. Thank you!"
                : waiting
                ? "Your order is waiting for payment"
                : "Thank you for your order"}
            </h1>
            <p className="text-muted mb-0">
              Your order number is <strong>#{order.id}</strong>. You can follow its progress on
              the My Orders page.
            </p>
          </div>

          {waiting && (
            <div className="alert alert-warning text-center">
              <p className="mb-2">We have not received your payment yet.</p>
              {payError && <p className="text-danger mb-2">{payError}</p>}
              <button className="btn btn-primary" onClick={handlePay} disabled={paying}>
                {paying ? "Please wait..." : "Pay now"}
              </button>
            </div>
          )}

          <div className="card shadow-sm">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="h5 mb-0">Order #{order.id}</h2>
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
                <div className="d-flex justify-content-between mb-2" key={item.id}>
                  <span>
                    {item.product_name} <span className="text-muted">x {item.quantity}</span>
                  </span>
                  <span>{formatPrice(item.line_total)}</span>
                </div>
              ))}

              <hr />
              <div className="d-flex justify-content-between mb-4">
                <strong>Total</strong>
                <strong>{formatPrice(order.total)}</strong>
              </div>

              <h3 className="h6">Delivering to</h3>
              <p className="mb-0">
                {order.full_name}
                <br />
                {order.address}
                <br />
                {order.city}, {order.state}
                <br />
                {order.phone}
              </p>
            </div>
          </div>

          <div className="d-flex flex-wrap justify-content-center gap-3 mt-4">
            <Link className="btn btn-brand" to="/my-orders">
              View my orders
            </Link>
            <Link className="btn btn-outline-primary" to="/products">
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}