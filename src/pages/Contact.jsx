
// Type your support email between the quotes, for example "support@yourshop.com".
const SUPPORT_EMAIL = "";

export default function Contact() {
  return (
    <div className="container py-5" style={{ maxWidth: 700 }}>
      <h1 className="mb-3">Contact us</h1>
      <p className="lead">
        Have a question about an order or a product? Send us an email and we will reply during
        working hours.
      </p>

      <div className="card shadow-sm">
        <div className="card-body">
          <h2 className="h5">Email</h2>
          {SUPPORT_EMAIL ? (
            <p className="mb-0">
              <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
            </p>
          ) : (
            <p className="mb-0 text-muted">Our email address will be shown here.</p>
          )}
        </div>
      </div>

      <p className="text-muted mt-4 mb-0">
        When you write about an order, include your order number so we can help you faster.
      </p>
    </div>
  );
}