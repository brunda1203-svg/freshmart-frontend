
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

import { addToCart } from '../redux/cartSlice'
import { addToFavourites } from '../redux/favouritesSlice'
import API from '../services/api'

import '../styles/ProductDetails.css'

function ProductDetails() {
  const { id } = useParams()
  const dispatch = useDispatch()

  const cartItems = useSelector((state) => state.cart.items)
  const favourites = useSelector((state) => state.favourites.items)

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await API.get(`/products/${id}`)
        setProduct(response.data)
      } catch (err) {
        setError('Product not found. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  const handleAddToCart = () => {
    const stock = Number(product.quantity || 0)

    if (stock <= 0) {
      alert('Sorry! This product is out of stock.')
      return
    }

    const existingProduct = cartItems.find(
      (item) => String(item.id) === String(product.id)
    )

    if (
      existingProduct &&
      existingProduct.quantity >= Number(existingProduct.stockLimit ?? stock)
    ) {
      alert('You have already added the maximum available quantity.')
      return
    }

    dispatch(addToCart(product))
    alert('Product added to cart!')
  }

  const handleAddToFavourites = () => {
    const alreadyFavourite = favourites.some(
      (item) => String(item.id) === String(product.id)
    )

    if (alreadyFavourite) {
      alert('This product is already in your favourites.')
      return
    }

    dispatch(addToFavourites(product))
    alert('Product added to favourites!')
  }

  if (loading) {
    return (
      <div className="product-details-page">
        <h2>Loading product details...</h2>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="product-details-page">
        <h2>{error || 'Product not found.'}</h2>
        <Link to="/products">Back to Products</Link>
      </div>
    )
  }

  return (
    <div className="product-details-page">
      <div className="product-details-container">

        <div className="product-details-image">
          {product.image ? (
            <img src={product.image} alt={product.name || 'Product'} />
          ) : (
            <div className="product-no-image">
              No Image Available
            </div>
          )}
        </div>

        <div className="product-details-info">
          <h1>{product.name}</h1>

          <p>
            <strong>Category:</strong> {product.category || 'Not specified'}
          </p>

          <h2>₹{Number(product.price || 0).toFixed(2)}</h2>

          <p>
            <strong>Available Quantity:</strong> {product.quantity ?? 0}
          </p>

          <p className="product-description">
            {product.description || 'No description available.'}
          </p>

          {Number(product.quantity) > 0 ? (
            <button onClick={handleAddToCart}>
              Add to Cart
            </button>
          ) : (
            <p className="out-of-stock">Out of Stock</p>
          )}

          <button onClick={handleAddToFavourites}>
            Add to Favourites
          </button>

          <Link to="/products" className="back-to-products">
            ← Back to Products
          </Link>
        </div>

      </div>
    </div>
  )
}

export default ProductDetails
