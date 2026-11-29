import { Navigate, Outlet } from 'react-router-dom'

function AdminRoute() {
  const savedUser = JSON.parse(
    localStorage.getItem('freshmartUser') || 'null'
  )

  if (!savedUser) {
    return <Navigate to="/login" replace />
  }

  if (savedUser.role !== 'admin') {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}

export default AdminRoute