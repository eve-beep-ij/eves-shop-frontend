
import { Link } from 'react-router-dom'
import { formatPrice } from '../utils/formatPrice'
import './Hero.css'

function Hero({
  product,
  eyebrow = 'NEW ARRIVALS',
  title = 'Great products, delivered to your door',
  text = 'Shop our latest arrivals at prices you will love.',
  promo = 'Delivery in 3-5 days',
}) {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-text">
          <p className="hero-eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="hero-sub">{text}</p>
          <Link to="/products" className="hero-btn">
            Shop now
          </Link>
        </div>

        <div className="hero-visual">
          <div className="hero-circle" aria-hidden="true"></div>
          <div className="hero-square" aria-hidden="true"></div>

          {product && (
            <Link to={`/products/${product.slug}`} className="hero-card">
              <div className="hero-card-img">
                {product.image && <img src={product.image} alt={product.name} />}
              </div>
              <div>
                <div className="hero-card-name">{product.name}</div>
                <div className="hero-card-price">
                  {formatPrice(product.selling_price)}
                </div>
                <span className="hero-card-promo">{promo}</span>
              </div>
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}

export default Hero