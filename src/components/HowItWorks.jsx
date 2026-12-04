
import './HowItWorks.css'

// Change these words if your process changes.
const steps = [
  { title: 'Choose your items', text: 'Browse the shop and add what you like to your cart.' },
  { title: 'Pay securely', text: 'Pay online with Paystack.' },
  { title: 'We arrange delivery', text: 'Once your payment is confirmed, we send your order to the address you give us.' },
  { title: 'Receive your order', text: 'Delivery takes 3-5 days.' },
]

function HowItWorks() {
  return (
    <section className="how">
      <div className="container py-5">
        <h2>How it works</h2>
        <p className="how-sub">From your cart to your door in four steps.</p>

        <div className="how-steps">
          {steps.map((step, index) => (
            <div className="how-step" key={step.title}>
              <div className="how-num">{index + 1}</div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks