
import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'

import {
  removeFromCart,
  updateQuantity
} from '../redux/cartSlice'

import '../styles/Cart.css'

function Cart() {
  const cartItems = useSelector((state) => state.cart.items)
  const dispatch = useDispatch()

  const total = cartItems.reduce(
    (sum, item) =>
      sum + Number(item.price || 0) * Number(item.quantity || 0),
    0
  )

  const handleIncrease = (item) => {
    const stockLimit = Number(item.stockLimit ?? item.quantity)

    if (item.quantity >= stockLimit) {
      alert('Available stock limit reached.')
      return
    }

    dispatch(updateQuantity({
      id: item.id,
      quantity: item.quantity + 1
    }))
  }

  const handleDecrease = (item) => {
    dispatch(updateQuantity({
      id: item.id,
      quantity: item.quantity - 1
    }))
  }

  const handleRemove = (id) => {
    dispatch(removeFromCart(id))
  }

  return (
    <div className="cart-page">
      <h1>My Shopping Cart 🛒</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty!</p>
          <Link to="/products">Continue Shopping</Link>
        </div>
      ) : (
        <div className="cart-container">

          {cartItems.map((item) => {
            const stockLimit = Number(
              item.stockLimit ?? item.quantity
            )

            return (
              <div className="cart-item" key={item.id}>

                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name || 'Product'}
                    width="100"
                  />
                )}

                <h3>{item.name}</h3>

                <p>
                  Price: ₹{Number(item.price || 0).toFixed(2)}
                </p>

                <div className="cart-quantity-controls">
                  <button
                    onClick={() => handleDecrease(item)}
                    disabled={item.quantity <= 1}
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => handleIncrease(item)}
                    disabled={item.quantity >= stockLimit}
                  >
                    +
                  </button>
                </div>

                <p>Available stock: {stockLimit}</p>

                <button
                  className="remove-btn"
                  onClick={() => handleRemove(item.id)}
                >
                  Remove
                </button>

                <p>
                  Subtotal: ₹
                  {(Number(item.price || 0) * item.quantity).toFixed(2)}
                </p>

              </div>
            )
          })}

          <h2>Total: ₹{total.toFixed(2)}</h2>

          <div className="cart-actions">
            <Link to="/products">Continue Shopping</Link>
            <Link to="/checkout">Proceed to Checkout</Link>
          </div>

        </div>
      )}
    </div>
  )
}

export default Cart
