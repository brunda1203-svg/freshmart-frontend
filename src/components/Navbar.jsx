import { Link, useLocation } from 'react-router-dom'
import { useMemo } from 'react'
import '../styles/Navbar.css'

function Navbar() {
  const location = useLocation()

  const user = useMemo(() => {
    try {
      return JSON.parse(
        localStorage.getItem('freshmartUser') || 'null'
      )
    } catch {
      return null
    }
  }, [location.pathname])

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        🌿 FreshMart
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/favourites">Favourites</Link>

        {user && (
          <>
            <Link to="/my-orders">My Orders</Link>
            <Link to="/profile">My Profile</Link>

            {user.role === 'admin' && (
              <Link to="/admin">Admin Dashboard</Link>
            )}

            <span>Hi, {user.name}</span>
            <Link to="/logout">Logout</Link>
          </>
        )}

        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}

        <Link to="/cart" className="cart-link">
          🛒 Cart
        </Link>
      </div>
    </nav>
  )
}

export default Navbar