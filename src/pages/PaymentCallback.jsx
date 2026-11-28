
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import api from "../api";

export default function PaymentCallback() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const reference = searchParams.get("reference") || searchParams.get("trxref");

  const [failed, setFailed] = useState(false);
  const [message, setMessage] = useState("");
  const started = useRef(false);

  useEffect(() => {
    // Make sure we only check once.
    if (started.current) return;
    started.current = true;

    if (!reference) {
      setFailed(true);
      setMessage("We could not find your payment reference.");
      return;
    }

    api
      .post("/orders/verify/", { reference })
      .then((res) => {
        navigate(`/order-success/${res.data.id}`, { replace: true });
      })
      .catch((err) => {
        setFailed(true);
        setMessage(
          err.response?.data?.detail ||
            "We could not confirm your payment. If money left your account, please contact us."
        );
      });
  }, [reference, navigate]);

  if (!failed) {
    return (
      <div className="container py-5 text-center">
        <h1 className="h4">Confirming your payment...</h1>
        <p className="text-muted">Please don't close this page.</p>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="alert alert-danger">{message}</div>
      <Link className="btn btn-primary me-2" to="/my-orders">
        View my orders
      </Link>
      <Link className="btn btn-outline-secondary" to="/products">
        Keep shopping
      </Link>
    </div>
  );
}