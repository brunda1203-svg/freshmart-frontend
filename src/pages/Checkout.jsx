
import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'

import { clearCart } from '../redux/cartSlice'
import API from '../services/api'

import '../styles/Checkout.css'

function Checkout() {
  const cartItems = useSelector((state) => state.cart.items)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [user, setUser] = useState(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery')

  const [loading, setLoading] = useState(true)
  const [placingOrder, setPlacingOrder] = useState(false)
  const [error, setError] = useState('')
  const [orderPlaced, setOrderPlaced] = useState(false)

  useEffect(() => {
    const loadCustomer = async () => {
      try {
        const savedUser = JSON.parse(
          localStorage.getItem('freshmartUser') || 'null'
        )

        if (!savedUser) {
          navigate('/login', { replace: true })
          return
        }

        const response = await API.get('/users')

        const currentUser = response.data.find(
          (item) =>
            String(item.id) === String(savedUser.id) ||
            item.email?.toLowerCase() === savedUser.email?.toLowerCase()
        )

        if (!currentUser) {
          localStorage.removeItem('freshmartUser')
          navigate('/login', { replace: true })
          return
        }

        setUser(currentUser)
        setName(currentUser.name || '')
        setPhone(currentUser.phone || '')
        setAddress(currentUser.address || '')

      } catch {
        setError('Unable to load your details. Please check the backend.')
      } finally {
        setLoading(false)
      }
    }

    loadCustomer()
  }, [navigate])

  const total = cartItems.reduce(
    (sum, item) =>
      sum + Number(item.price || 0) * Number(item.quantity || 0),
    0
  )

  const handlePlaceOrder = async (e) => {
    e.preventDefault()

    if (!user) {
      navigate('/login', { replace: true })
      return
    }

    if (cartItems.length === 0) {
      setError('Your cart is empty.')
      return
    }

    if (!name.trim() || !phone.trim() || !address.trim()) {
      setError('Please enter your name, phone number and address.')
      return
    }

    if (!paymentMethod) {
      setError('Please select a payment method.')
      return
    }

    setPlacingOrder(true)
    setError('')

    const stockUpdates = []

    try {
      const productsResponse = await API.get('/products')
      const latestProducts = productsResponse.data

      // Check product availability
      for (const item of cartItems) {
        const latestProduct = latestProducts.find(
          (product) => String(product.id) === String(item.id)
        )

        if (!latestProduct) {
          throw new Error(`${item.name} is no longer available.`)
        }

        if (Number(latestProduct.quantity) < Number(item.quantity)) {
          throw new Error(
            `Only ${latestProduct.quantity} units of ${item.name} are available.`
          )
        }
      }

      // Deduct product stock
      for (const item of cartItems) {
        const latestProduct = latestProducts.find(
          (product) => String(product.id) === String(item.id)
        )

        const oldQuantity = Number(latestProduct.quantity)
        const newQuantity = oldQuantity - Number(item.quantity)

        await API.patch(`/products/${latestProduct.id}`, {
          quantity: newQuantity
        })

        stockUpdates.push({
          id: latestProduct.id,
          oldQuantity
        })
      }

      // Update customer details
      const userResponse = await API.patch(
        `/users/${user.id}`,
        {
          name: name.trim(),
          phone: phone.trim(),
          address: address.trim()
        }
      )

      const savedUser = {
        ...user,
        ...userResponse.data
      }

      localStorage.setItem(
        'freshmartUser',
        JSON.stringify(savedUser)
      )

      setUser(savedUser)

      // Prepare order information
      const orderData = {
        userId: savedUser.id,
        customerEmail: savedUser.email,
        customerName: name.trim(),
        phone: phone.trim(),
        address: address.trim(),
        items: cartItems,
        total,
        paymentMethod,
        paymentStatus:
          paymentMethod === 'Cash on Delivery'
            ? 'Pay on Delivery'
            : 'Demo - Not Processed',
        orderDate: new Date().toISOString(),
        status: 'Pending'
      }

      // Save order
      await API.post('/orders', orderData)

      dispatch(clearCart())
      setOrderPlaced(true)

    } catch (err) {
      // Restore stock if an earlier operation failed
      for (const update of [...stockUpdates].reverse()) {
        try {
          await API.patch(`/products/${update.id}`, {
            quantity: update.oldQuantity
          })
        } catch {
          console.error(
            'Unable to restore product stock:',
            update.id
          )
        }
      }

      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to place your order. Please try again.'
      )

    } finally {
      setPlacingOrder(false)
    }
  }

  if (loading) {
    return (
      <div className="checkout-page">
        <h2>Loading your details...</h2>
      </div>
    )
  }

  if (orderPlaced) {
    return (
      <div className="checkout-page">
        <div className="checkout-success">
          <h1>Order Placed Successfully! 🎉</h1>

          <p>Thank you for shopping with FreshMart.</p>

          <p>
            <strong>Payment Method:</strong> {paymentMethod}
          </p>

          <p>
            {paymentMethod === 'Cash on Delivery'
              ? 'Please pay when your order is delivered.'
              : 'This was a demo payment selection. No actual payment was processed.'}
          </p>

          <button onClick={() => navigate('/my-orders')}>
            View My Orders
          </button>

          <button onClick={() => navigate('/products')}>
            Continue Shopping
          </button>
        </div>
      </div>
    )
  }

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page">
        <h1>Checkout</h1>
        <p>Your cart is empty!</p>
        <Link to="/products">Continue Shopping</Link>
      </div>
    )
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      {error && (
        <p className="checkout-error">{error}</p>
      )}

      <div className="checkout-container">

        <form onSubmit={handlePlaceOrder}>
          <h2>Customer Details</h2>

          <label>Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email</label>
          <input
            type="email"
            value={user?.email || ''}
            readOnly
          />

          <label>Phone Number</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <label>Delivery Address</label>
          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />

          <h2 className="payment-heading">
            Select Payment Method
          </h2>

          <div className="payment-options">

            <label className={`payment-option ${paymentMethod === 'Cash on Delivery' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="payment"
                value="Cash on Delivery"
                checked={paymentMethod === 'Cash on Delivery'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <span className="payment-icon">💵</span>
              <span>
                <strong>Cash on Delivery</strong>
                <small>Pay when your order arrives</small>
              </span>
            </label>

            <label className={`payment-option ${paymentMethod === 'Card' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="payment"
                value="Card"
                checked={paymentMethod === 'Card'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <span className="payment-icon">💳</span>
              <span>
                <strong>Debit / Credit Card</strong>
                <small>Demo payment option</small>
              </span>
            </label>

            <label className={`payment-option ${paymentMethod === 'UPI / PhonePe' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="payment"
                value="UPI / PhonePe"
                checked={paymentMethod === 'UPI / PhonePe'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <span className="payment-icon">📱</span>
              <span>
                <strong>UPI / PhonePe</strong>
                <small>Demo payment option</small>
              </span>
            </label>

          </div>

          <p className="demo-payment-note">
            Note: Card and UPI payments are simulated for this project.
            No real payment will be made.
          </p>

          <button
            type="submit"
            className="proceed-checkout-btn"
            disabled={placingOrder}
          >
            {placingOrder
              ? 'Processing Order...'
              : 'Proceed to Place Order'}
          </button>
        </form>

        <div className="checkout-summary">
          <h2>Confirm Your Order</h2>

          {cartItems.map((item) => (
            <p key={item.id}>
              {item.name} × {item.quantity}
              {' — '}
              ₹{(
                Number(item.price || 0) * item.quantity
              ).toFixed(2)}
            </p>
          ))}

          <h3>Total: ₹{total.toFixed(2)}</h3>

          <div className="summary-payment">
            <strong>Selected Payment:</strong>
            <p>{paymentMethod}</p>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Checkout
