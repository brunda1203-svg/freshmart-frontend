
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import API from '../services/api'

import '../styles/Register.css'

function Register() {
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleRegister = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await API.get('/users')

      const cleanEmail = email.trim().toLowerCase()

      const existingUser = response.data.find(
        (user) =>
          user.email?.toLowerCase() === cleanEmail
      )

      if (existingUser) {
        setError('This email is already registered.')
        return
      }

      await API.post('/users', {
        name: name.trim(),
        email: cleanEmail,
        password,
        role: 'customer'
      })

      alert('Registration successful! Please login.')

      navigate('/login')

    } catch (error) {
      setError(
        'Registration failed. Check whether the backend is running.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="register-page">
      <div className="register-container">

        <h1>Create Account 🌿</h1>

        <p>Join FreshMart and start shopping!</p>

        <form onSubmit={handleRegister}>

          <label>Full Name</label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            required
          />

          <label>Email Address</label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />

          <label>Password</label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create a password"
            minLength={6}
            required
          />

          {error && (
            <p className="register-error">
              {error}
            </p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? 'Creating Account...' : 'Register'}
          </button>

        </form>

        <p className="login-link">
          Already have an account?{' '}
          <Link to="/login">Login</Link>
        </p>

      </div>
    </div>
  )
}

export default Register
