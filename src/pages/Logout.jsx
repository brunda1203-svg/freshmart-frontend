import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'

import { clearFavourites } from '../redux/favouritesSlice'

import '../styles/Logout.css'

function Logout() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  useEffect(() => {
    localStorage.removeItem('freshmartUser')

    dispatch(clearFavourites())

    navigate('/login', { replace: true })
  }, [dispatch, navigate])

  return (
    <div className="logout-page">
      <h1>Logging out...</h1>
    </div>
  )
}

export default Logout