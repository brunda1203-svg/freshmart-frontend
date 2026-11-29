
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import API from '../services/api'

import '../styles/Profile.css'

function Profile() {
  const navigate = useNavigate()

  const [profile, setProfile] = useState(null)
  const [originalProfile, setOriginalProfile] = useState(null)
  const [editing, setEditing] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const loadProfile = async () => {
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
          (user) =>
            String(user.id) === String(savedUser.id)
        )

        if (!currentUser) {
          localStorage.removeItem('freshmartUser')
          navigate('/login', { replace: true })
          return
        }

        setProfile(currentUser)
        setOriginalProfile(currentUser)

      } catch (error) {
        alert('Unable to load profile. Please check the backend.')
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [navigate])

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    })
  }

  const handleSave = async (e) => {
    e.preventDefault()

    if (!profile.name.trim()) {
      alert('Please enter your name.')
      return
    }

    setSaving(true)

    try {
      const updatedDetails = {
        name: profile.name.trim(),
        phone: profile.phone?.trim() || '',
        address: profile.address?.trim() || ''
      }

      const response = await API.patch(
        `/users/${profile.id}`,
        updatedDetails
      )

      const updatedProfile = response.data

      setProfile(updatedProfile)
      setOriginalProfile(updatedProfile)

      localStorage.setItem(
        'freshmartUser',
        JSON.stringify(updatedProfile)
      )

      setEditing(false)

      alert('Profile updated successfully!')

    } catch (error) {
      alert('Unable to update profile. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const handleCancel = () => {
    setProfile(originalProfile)
    setEditing(false)
  }

  if (loading) {
    return (
      <div className="profile-page">
        Loading profile...
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="profile-page">
        Profile could not be loaded.
      </div>
    )
  }

  return (
    <div className="profile-page">
      <div className="profile-container">

        <h1>My Profile 🌿</h1>

        <div className="profile-avatar">
          {profile.name?.charAt(0).toUpperCase() || 'U'}
        </div>

        <h2>{profile.name}</h2>

        <p>{profile.email}</p>

        <form onSubmit={handleSave}>

          <label>Full Name</label>

          <input
            type="text"
            name="name"
            value={profile.name || ''}
            onChange={handleChange}
            disabled={!editing || saving}
            required
          />

          <label>Email Address</label>

          <input
            type="email"
            value={profile.email || ''}
            disabled
          />

          <label>Phone Number</label>

          <input
            type="tel"
            name="phone"
            value={profile.phone || ''}
            onChange={handleChange}
            disabled={!editing || saving}
            placeholder="Enter your phone number"
          />

          <label>Delivery Address</label>

          <textarea
            name="address"
            value={profile.address || ''}
            onChange={handleChange}
            disabled={!editing || saving}
            placeholder="Enter your delivery address"
          />

          {editing ? (

            <div className="profile-buttons">

              <button type="submit" disabled={saving}>
                {saving ? 'Saving...' : 'Save Changes'}
              </button>

              <button
                type="button"
                onClick={handleCancel}
                disabled={saving}
              >
                Cancel
              </button>

            </div>

          ) : (

            <button
              type="button"
              onClick={() => setEditing(true)}
            >
              Edit Profile
            </button>

          )}

        </form>

        <div className="profile-links">
          <Link to="/my-orders">My Orders</Link>
          <Link to="/favourites">My Favourites</Link>
        </div>

      </div>
    </div>
  )
}

export default Profile
