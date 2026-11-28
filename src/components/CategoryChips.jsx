
import { Link } from 'react-router-dom'
import './CategoryChips.css'

function CategoryChips({ categories }) {
  if (categories.length === 0) return null

  return (
    <section className="cat-chips">
      <div className="cat-chips-inner">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={`/products?category=${cat.slug}`}
            className="cat-chip"
          >
            {cat.name}
          </Link>
        ))}
        <Link to="/products" className="cat-chip">
          All products
        </Link>
      </div>
    </section>
  )
}

export default CategoryChips