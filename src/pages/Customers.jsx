import { useEffect, useState } from 'react'
import API from '../services/api'
import '../styles/Customers.css'

function Customers() {
  const [customers, setCustomers] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const response = await API.get('/users')
        setCustomers(response.data)
      } catch (err) {
        setError('Unable to load customers. Please check the backend.')
      } finally {
        setLoading(false)
      }
    }

    fetchCustomers()
  }, [])

  const filteredCustomers = customers.filter((customer) => {
    const searchText = search.toLowerCase()

    return (
      customer.name?.toLowerCase().includes(searchText) ||
      customer.email?.toLowerCase().includes(searchText) ||
      customer.phone?.toLowerCase().includes(searchText)
    )
  })

  if (loading) {
    return (
      <div className="customers-page">
        <h2>Loading customers...</h2>
      </div>
    )
  }

  return (
    <div className="customers-page">
      <h1>Customer Management</h1>
      <p>View and manage FreshMart registered customers.</p>

      <div className="customers-summary">
        <div className="customers-summary-card">
          <h2>{customers.length}</h2>
          <p>Total Registered Customers</p>
        </div>
      </div>

      <div className="customers-toolbar">
        <input
          type="text"
          placeholder="Search by name, email or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {error && <p className="customers-error">{error}</p>}

      {!error && filteredCustomers.length === 0 && (
        <p className="customers-empty">No customers found.</p>
      )}

      {!error && filteredCustomers.length > 0 && (
        <div className="customers-table-wrapper">
          <table className="customers-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.map((customer) => (
                <tr key={customer.id}>
                  <td>{customer.name || 'Not provided'}</td>
                  <td>{customer.email || 'Not provided'}</td>
                  <td>{customer.phone || 'Not provided'}</td>
                  <td>{customer.address || 'Not provided'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default Customers