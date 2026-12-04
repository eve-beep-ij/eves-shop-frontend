
import { Link } from 'react-router-dom'
import { formatPrice } from '../utils/formatPrice'
import './Hero.css'

function CartIcon() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="9" cy="20" r="1.5" />
      <circle cx="18" cy="20" r="1.5" />
      <path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 7H6" />
    </svg>
  )
}

// Puts the highlight word in its own colored span.
// If the word is not found in the title, the title is shown as plain text.
function renderTitle(title, highlight) {
  if (!highlight || !title.includes(highlight)) return title
  const [before, ...rest] = title.split(highlight)
  return (
    <>
      {before}
      <span className="hero-highlight">{highlight}</span>
      {rest.join(highlight)}
    </>
  )
}

function Hero({
  product,
  eyebrow = 'NEW ARRIVALS',
  title = 'Great products, delivered to your door',
  highlight = 'delivered',
  text = 'Shop our latest arrivals at prices you will love.',
  promo = 'Delivery in 3-5 days',
}) {
  const visual = (
    <>
      <div className="hero-blob" aria-hidden="true"></div>
      <div className="hero-badge" aria-hidden="true">
        <CartIcon />
      </div>

      {product && (
        <>
          <div className="hero-photo">
            {product.image ? (
              <img src={product.image} alt={product.name} />
            ) : (
              <div className="hero-photo-empty">No image</div>
            )}
          </div>

          <div className="hero-tag">
            {product.category && <small>{product.category.name}</small>}
            <div className="hero-tag-name">{product.name}</div>
            <div className="hero-tag-price">{formatPrice(product.selling_price)}</div>
            <span className="hero-tag-promo">{promo}</span>
          </div>
        </>
      )}
    </>
  )

  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-text">
          <p className="hero-eyebrow">{eyebrow}</p>
          <h1>{renderTitle(title, highlight)}</h1>
          <p className="hero-sub">{text}</p>
          <Link to="/products" className="hero-btn">
            Shop now
          </Link>
        </div>

        {product ? (
          <Link to={`/products/${product.slug}`} className="hero-visual">
            {visual}
          </Link>
        ) : (
          <div className="hero-visual">{visual}</div>
        )}
      </div>
    </section>
  )
}

export default Hero