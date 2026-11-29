
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'

import { setFavourites } from '../redux/favouritesSlice'
import API from '../services/api'

import '../styles/Login.css'

function Login() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await API.get('/users')
      const users = response.data

      const loggedInUser = users.find(
        (user) =>
          user.email?.toLowerCase() === email.trim().toLowerCase() &&
          user.password === password
      )

      if (!loggedInUser) {
        setError('Incorrect email or password.')
        return
      }

      localStorage.setItem(
        'freshmartUser',
        JSON.stringify(loggedInUser)
      )

      let savedFavourites = []

      try {
        savedFavourites = JSON.parse(
          localStorage.getItem(
            `freshmartFavourites_${loggedInUser.id}`
          ) || '[]'
        )
      } catch {
        savedFavourites = []
      }

      dispatch(
        setFavourites(
          Array.isArray(savedFavourites) ? savedFavourites : []
        )
      )

      alert('Login successful! Welcome to FreshMart.')

      navigate('/')

    } catch (err) {
      setError(
        'Unable to connect to the server. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-container">

        <h1>Welcome Back!</h1>

        <p>Login to your FreshMart account</p>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <p className="login-error">
              {error}
            </p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>

        </form>

        <p className="register-link">
          Don't have an account?{' '}
          <Link to="/register">Register</Link>
        </p>

      </div>
    </div>
  )
}

export default Login
