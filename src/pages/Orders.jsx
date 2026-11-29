
import { useEffect, useState } from 'react'

import API from '../services/api'

import '../styles/Orders.css'

function Orders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingOrder, setUpdatingOrder] = useState(null)

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await API.get('/orders')
        setOrders(response.data)
      } catch (err) {
        setError('Unable to load customer orders. Please check the backend.')
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [])

  const updateStatus = async (orderId, newStatus) => {
    setUpdatingOrder(orderId)

    try {
      await API.patch(`/orders/${orderId}`, {
        status: newStatus
      })

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          String(order.id) === String(orderId)
            ? { ...order, status: newStatus }
            : order
        )
      )

    } catch (err) {
      alert('Unable to update order status. Please try again.')
    } finally {
      setUpdatingOrder(null)
    }
  }

  const formatDate = (date) => {
    if (!date) return 'Date unavailable'

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return 'Date unavailable'
    }

    return parsedDate.toLocaleString('en-IN')
  }

  if (loading) {
    return (
      <div className="admin-orders-page">
        <h2>Loading customer orders...</h2>
      </div>
    )
  }

  return (
    <div className="admin-orders-page">

      <h1>Customer Orders 📦</h1>

      <p>Manage and monitor all FreshMart customer orders.</p>

      {error && (
        <p className="orders-error">{error}</p>
      )}

      <div className="admin-orders-container">

        <h2>Total Orders: {orders.length}</h2>

        {!error && orders.length === 0 && (
          <p>No customer orders available yet.</p>
        )}

        {orders.map((order) => (

          <div className="admin-order-card" key={order.id}>

            <h3>Order #{order.id}</h3>

            <p>
              <strong>Customer:</strong>{' '}
              {order.customerName || 'N/A'}
            </p>

            <p>
              <strong>Email:</strong>{' '}
              {order.customerEmail || 'N/A'}
            </p>

            <p>
              <strong>Phone:</strong>{' '}
              {order.phone || 'N/A'}
            </p>

            <p>
              <strong>Address:</strong>{' '}
              {order.address || 'N/A'}
            </p>

            <p>
              <strong>Order Date:</strong>{' '}
              {formatDate(order.orderDate)}
            </p>

            <h4>Ordered Products</h4>

            {Array.isArray(order.items) && order.items.length > 0 ? (

              order.items.map((item, index) => (

                <p key={item.id || index}>
                  {item.name || item.title || 'Product'} ×{' '}
                  {item.quantity || 0} — ₹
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

            <div className="order-status-control">

              <label htmlFor={`status-${order.id}`}>
                <strong>Order Status:</strong>
              </label>

              <select
                id={`status-${order.id}`}
                value={order.status || 'Pending'}
                onChange={(e) =>
                  updateStatus(order.id, e.target.value)
                }
                disabled={String(updatingOrder) === String(order.id)}
              >
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>

              {String(updatingOrder) === String(order.id) && (
                <span> Updating...</span>
              )}

            </div>

          </div>

        ))}

      </div>

    </div>
  )
}

export default Orders
