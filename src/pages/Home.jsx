import { Link } from 'react-router-dom'
import '../styles/Home.css'

function Home() {
  const categories = [
    { name: 'Vegetables', icon: '🥦', value: 'Vegetables' },
    { name: 'Fruits', icon: '🍎', value: 'Fruits' },
    { name: 'Dairy Products', icon: '🥛', value: 'Dairy' },
    { name: 'Bakery', icon: '🍞', value: 'Bakery' },
    { name: 'Beverages', icon: '🥤', value: 'Beverages' }
  ]

  return (
    <div className="home-page">

      <section className="hero-section">
        <h1>Welcome to FreshMart 🌿</h1>

        <p>
          Fresh groceries, quality products,
          and everything you need in one place.
        </p>

        <Link to="/products" className="shop-now-btn">
          Shop Now
        </Link>
      </section>

      <section className="home-categories">
        <h2>Shop by Categories</h2>

        <div className="category-list">
          {categories.map((category) => (
            <Link
              key={category.value}
              to={'/products?category=' + encodeURIComponent(category.value)}
              className="category-item"
            >
              <span>{category.icon}</span>
              {category.name}
            </Link>
          ))}
        </div>
      </section>

    </div>
  )
}

export default Home