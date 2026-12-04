
import { Link } from "react-router-dom";

// Change these words so they describe your shop.
const promises = [
  { title: "Delivery", text: "Delivery in 3-5 days." },
  { title: "Returns", text: "Returns accepted within 48 hours." },
  { title: "Payment", text: "Pay securely with Paystack." },
  { title: "Support", text: "Email us and we reply during working hours." },
];

export default function About() {
  return (
    <div className="container py-5" style={{ maxWidth: 900 }}>
      <h1 className="mb-3">About Eves Shop</h1>
      <p className="lead">
        We sell electronics and fashion, and we deliver them to your door.
      </p>
      <p>
        Browse the shop, add what you like to your cart and pay online. Once your payment is
        confirmed, we arrange delivery to the address you give us.
      </p>

      <div className="row g-3 my-4">
        {promises.map((item) => (
          <div className="col-12 col-md-6" key={item.title}>
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h2 className="h5">{item.title}</h2>
                <p className="mb-0 text-muted">{item.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Link className="btn btn-brand me-2" to="/products">
        Start shopping
      </Link>
      <Link className="btn btn-outline-primary" to="/contact">
        Contact us
      </Link>
    </div>
  );
}