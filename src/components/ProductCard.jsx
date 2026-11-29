
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

import { addToCart, updateQuantity } from '../redux/cartSlice'

import {
  addToFavourites,
  removeFromFavourites
} from '../redux/favouritesSlice'

import '../styles/ProductCard.css'

function ProductCard({ product }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const cartItems = useSelector((state) => state.cart.items)
  const favourites = useSelector((state) => state.favourites.items)

  const cartProduct = cartItems.find(
    (item) => String(item.id) === String(product.id)
  )

  const quantity = cartProduct ? cartProduct.quantity : 0

  const isFavourite = favourites.some(
    (item) => String(item.id) === String(product.id)
  )

  const stock = Number(product.quantity || 0)

  const availableLimit = cartProduct
    ? Math.min(stock, Number(cartProduct.stockLimit ?? stock))
    : stock

  const isOutOfStock = stock <= 0

  const handleAddToCart = () => {
    if (isOutOfStock) {
      alert('This product is out of stock.')
      return
    }

    dispatch(addToCart(product))
  }

  const handleIncrease = () => {
    if (quantity >= availableLimit) {
      alert('Available stock limit reached.')
      return
    }

    dispatch(updateQuantity({
      id: product.id,
      quantity: quantity + 1
    }))
  }

  const handleDecrease = () => {
    dispatch(updateQuantity({
      id: product.id,
      quantity: quantity - 1
    }))
  }

  const handleWishlist = () => {
    if (isFavourite) {
      dispatch(removeFromFavourites(product.id))
    } else {
      dispatch(addToFavourites(product))
    }
  }

  const openProductDetails = () => {
    navigate(`/product/${product.id}`)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      openProductDetails()
    }
  }

  return (
    <div className="product-card">

      <button
        type="button"
        className="wishlist-btn"
        onClick={handleWishlist}
        aria-label={
          isFavourite
            ? 'Remove from favourites'
            : 'Add to favourites'
        }
      >
        {isFavourite ? '❤️' : '🤍'}
      </button>

      <div
        className="product-card-details"
        onClick={openProductDetails}
        role="button"
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        {product.image ? (
          <img
            src={product.image}
            alt={product.name || 'Product'}
            className="product-image"
          />
        ) : (
          <div className="product-image">
            No Image
          </div>
        )}

        <div className="product-info">
          <h3>{product.name}</h3>

          <p className="product-category">
            {product.category}
          </p>

          <p className="product-price">
            ₹{Number(product.price || 0).toFixed(2)}
          </p>

          <p>
            {isOutOfStock
              ? 'Out of Stock'
              : `Stock: ${stock}`}
          </p>
        </div>
      </div>

      {isOutOfStock ? (
        <button className="add-cart-btn" disabled>
          Out of Stock
        </button>
      ) : quantity === 0 ? (
        <button
          className="add-cart-btn"
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>
      ) : (
        <div className="quantity-controls">
          <button onClick={handleDecrease}>
            −
          </button>

          <span>{quantity}</span>

          <button
            onClick={handleIncrease}
            disabled={quantity >= availableLimit}
          >
            +
          </button>
        </div>
      )}

    </div>
  )
}

export default ProductCard
