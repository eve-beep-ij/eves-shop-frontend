
import './TrustRow.css'

// Type your support email between the quotes, for example "support@yourshop.com".
// While it is empty, the support box shows plain text with no link.
const SUPPORT_EMAIL = ''

// Change these words if your shop's rules change.
const items = [
  { title: 'Fast delivery', detail: 'Delivery in 3-5 days' },
  { title: 'Easy returns', detail: 'Returns accepted within 48 hours' },
  { title: 'Secure checkout', detail: 'Pay securely with Paystack' },
]

function TrustRow() {
  return (
    <section className="trust">
      <div className="trust-inner">
        {items.map((item) => (
          <div className="trust-item" key={item.title}>
            <strong>{item.title}</strong>
            <p>{item.detail}</p>
          </div>
        ))}

        <div className="trust-item">
          <strong>Customer support</strong>
          <p>
            {SUPPORT_EMAIL ? (
              <a className="trust-link" href={`mailto:${SUPPORT_EMAIL}`}>
                Email us during working hours
              </a>
            ) : (
              'Email us during working hours'
            )}
          </p>
        </div>
      </div>
    </section>
  )
}

export default TrustRow