import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link, useSearchParams } from 'react-router-dom'

import API from '../services/api'
import { addToCart } from '../redux/cartSlice'

import ProductCard from '../components/ProductCard'
import SearchBar from '../components/SearchBar'

import '../styles/Products.css'

function Products() {
  const [products, setProducts] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [searchParams] = useSearchParams()
  const selectedCategory = searchParams.get('category') || ''

  const dispatch = useDispatch()

  useEffect(() => {
    API.get('/products')
      .then((response) => {
        setProducts(Array.isArray(response.data) ? response.data : [])
        setLoading(false)
      })
      .catch(() => {
        setError('Unable to load products. Please try again.')
        setLoading(false)
      })
  }, [])

  const filteredProducts = products.filter((product) => {
    const matchesSearch = String(product.name || '')
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesCategory = selectedCategory
      ? String(product.category || '').toLowerCase() ===
        selectedCategory.toLowerCase()
      : true

    return matchesSearch && matchesCategory
  })

  return (
    <div className="products-page">
      <h1>
        {selectedCategory
          ? `${selectedCategory} Products`
          : 'Our Products 🛒'}
      </h1>

      <p className="products-description">
        Explore our fresh and quality grocery collection.
      </p>

      {selectedCategory && (
        <p>
          Showing category: <strong>{selectedCategory}</strong>
          {' | '}
          <Link to="/products">View All Products</Link>
        </p>
      )}

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      {loading && <p>Loading products...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && (
        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={(item) => dispatch(addToCart(item))}
              />
            ))
          ) : (
            <p>No products found in this category.</p>
          )}
        </div>
      )}
    </div>
  )
}

export default Products