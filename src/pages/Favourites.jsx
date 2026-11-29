
import { useSelector, useDispatch } from 'react-redux'

import {
  removeFromFavourites
} from '../redux/favouritesSlice'

import { addToCart } from '../redux/cartSlice'

import '../styles/Favourites.css'

function Favourites() {
  const favourites = useSelector(
    (state) => state.favourites.items
  )

  const cartItems = useSelector(
    (state) => state.cart.items
  )

  const dispatch = useDispatch()

  const handleMoveToCart = (product) => {
    const stockLimit = Number(product.quantity || 0)

    if (stockLimit <= 0) {
      alert('Sorry! This product is out of stock.')
      return
    }

    const existingCartItem = cartItems.find(
      (item) => String(item.id) === String(product.id)
    )

    const currentQuantity = existingCartItem
      ? Number(existingCartItem.quantity)
      : 0

    const availableLimit = existingCartItem
      ? Math.min(
          stockLimit,
          Number(existingCartItem.stockLimit ?? stockLimit)
        )
      : stockLimit

    if (currentQuantity >= availableLimit) {
      alert('You have already added the maximum available quantity.')
      return
    }

    dispatch(addToCart(product))
    dispatch(removeFromFavourites(product.id))
  }

  return (
    <div className="favourites-page">

      <h1>My Wishlist ❤️</h1>

      <p className="favourites-description">
        Your favourite grocery products in one place.
      </p>

      {favourites.length === 0 ? (

        <div className="empty-wishlist">
          <h2>Your wishlist is empty!</h2>
          <p>Click the heart on any product to save it here.</p>
        </div>

      ) : (

        <div className="favourites-grid">

          {favourites.map((product) => (

            <div className="favourite-card" key={product.id}>

              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name || 'Product'}
                />
              ) : (
                <div className="favourite-no-image">
                  No Image Available
                </div>
              )}

              <h3>{product.name}</h3>

              <p>{product.category}</p>

              <h3>
                ₹{Number(product.price || 0).toFixed(2)}
              </h3>

              <button
                className="move-cart-btn"
                onClick={() => handleMoveToCart(product)}
              >
                Move to Cart 🛒
              </button>

              <button
                className="remove-favourite-btn"
                onClick={() =>
                  dispatch(removeFromFavourites(product.id))
                }
              >
                Remove ❤️
              </button>

            </div>

          ))}

        </div>

      )}

    </div>
  )
}

export default Favourites
