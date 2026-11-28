
import { Link } from 'react-router-dom'
import './ShopByCategory.css'

function ShopByCategory({ categories, products }) {
  if (categories.length === 0) return null

  return (
    <section className="shop-cats">
      <div className="shop-cats-inner">
        <h2>Shop by category</h2>
        <div className="shop-cats-grid">
          {categories.map((cat) => {
            const sample = products.find(
              (p) => p.category && p.category.name === cat.name && p.image
            )

            return (
              <Link
                key={cat.id}
                to={`/products?category=${cat.slug}`}
                className="shop-cat-tile"
              >
                {sample && (
                  <div className="shop-cat-img">
                    <img src={sample.image} alt={cat.name} />
                  </div>
                )}
                <span className="shop-cat-name">{cat.name}</span>
                <span className="shop-cat-link">Shop now</span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ShopByCategory