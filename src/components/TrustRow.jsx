
import './TrustRow.css'

// CHANGE THESE WORDS so they are true for your shop
const items = [
  { title: 'Fast delivery', detail: 'Delivery in 3-5 days' },
  { title: 'Easy returns', detail: 'Ask us about returns' },
  { title: 'Secure checkout', detail: 'Safe and simple payment' },
  { title: 'Customer support', detail: 'We reply to your questions' },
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
      </div>
    </section>
  )
}

export default TrustRow