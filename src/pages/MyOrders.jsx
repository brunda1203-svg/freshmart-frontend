
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import API from '../services/api'

import '../styles/MyOrders.css'

function MyOrders() {
  const navigate = useNavigate()

  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const savedUser = JSON.parse(
          localStorage.getItem('freshmartUser') || 'null'
        )

        if (!savedUser) {
          navigate('/login', { replace: true })
          return
        }

        const response = await API.get('/orders')

        const customerOrders = response.data
          .filter(
            (order) =>
              String(order.userId) === String(savedUser.id)
          )
          .sort(
            (a, b) =>
              new Date(b.orderDate || 0) -
              new Date(a.orderDate || 0)
          )

        setOrders(customerOrders)

      } catch (err) {
        setError('Unable to load your orders. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    loadOrders()
  }, [navigate])

  return (
    <div className="my-orders-page">

      <h1>My Orders 📦</h1>

      {loading && (
        <p className="orders-loading">
          Loading your orders...
        </p>
      )}

      {error && (
        <p className="orders-error">
          {error}
        </p>
      )}

      {!loading && !error && orders.length === 0 && (
        <div className="empty-orders">
          <h2>No Orders Yet!</h2>
          <p>You haven't placed any orders yet.</p>
        </div>
      )}

      {!loading && !error && orders.map((order) => (

        <div className="order-card" key={order.id}>

          <h3>Order #{order.id}</h3>

          <p>
            <strong>Name:</strong> {order.customerName || 'N/A'}
          </p>

          <p>
            <strong>Phone:</strong> {order.phone || 'N/A'}
          </p>

          <p>
            <strong>Address:</strong> {order.address || 'N/A'}
          </p>

          <p>
            <strong>Date:</strong>{' '}
            {order.orderDate
              ? new Date(order.orderDate).toLocaleString()
              : 'N/A'}
          </p>

          <h4>Ordered Products</h4>

          {Array.isArray(order.items) && order.items.length > 0 ? (
            order.items.map((item, index) => (
              <p key={`${item.id}-${index}`}>
                {item.name} × {item.quantity} — ₹
                {(
                  Number(item.price || 0) *
                  Number(item.quantity || 0)
                ).toFixed(2)}
              </p>
            ))
          ) : (
            <p>No product details available.</p>
          )}

          <h3>
            Total: ₹{Number(order.total || 0).toFixed(2)}
          </h3>

          <p className="order-status">
            Status: {order.status || 'Pending'}
          </p>

        </div>

      ))}

    </div>
  )
}

export default MyOrders
