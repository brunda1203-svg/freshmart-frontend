import { Link } from 'react-router-dom'
import '../styles/AdminDashboard.css'

function AdminDashboard() {
  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <p>Welcome to the FreshMart Admin Panel!</p>

      <div className="admin-cards">
        <Link to="/admin/products" className="admin-card">
          <h2>Products</h2>
          <p>Manage grocery products</p>
          <span>Manage Products →</span>
        </Link>

        <Link to="/admin/orders" className="admin-card">
          <h2>Orders</h2>
          <p>View customer orders</p>
          <span>View Orders →</span>
        </Link>

        <Link to="/admin/customers" className="admin-card">
          <h2>Customers</h2>
          <p>Manage customer information</p>
          <span>View Customers →</span>
        </Link>
      </div>
    </div>
  )
}

export default AdminDashboard