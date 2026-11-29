
import { useEffect, useState } from 'react'

import API from '../services/api'

import '../styles/ManageProducts.css'

function ManageProducts() {
  const [products, setProducts] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    quantity: '',
    image: '',
    description: ''
  })

  const fetchProducts = async () => {
    try {
      setError('')

      const response = await API.get('/products')

      setProducts(response.data)
    } catch (err) {
      setError('Unable to load products. Please check the backend.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }))
  }

  const resetForm = () => {
    setEditingId(null)

    setFormData({
      name: '',
      category: '',
      price: '',
      quantity: '',
      image: '',
      description: ''
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const price = Number(formData.price)
    const quantity = Number(formData.quantity)

    if (!formData.name.trim() || !formData.category.trim()) {
      alert('Please enter the product name and category.')
      return
    }

    if (!Number.isFinite(price) || price <= 0) {
      alert('Please enter a valid product price.')
      return
    }

    if (
      !Number.isInteger(quantity) ||
      quantity < 0
    ) {
      alert('Please enter a valid whole-number quantity.')
      return
    }

    const productData = {
      name: formData.name.trim(),
      category: formData.category.trim(),
      price,
      quantity,
      image: formData.image.trim(),
      description: formData.description.trim()
    }

    setSaving(true)

    try {
      if (editingId !== null) {
        const response = await API.patch(
          `/products/${editingId}`,
          productData
        )

        setProducts((previous) =>
          previous.map((product) =>
            String(product.id) === String(editingId)
              ? response.data
              : product
          )
        )

        alert('Product updated successfully!')
      } else {
        const response = await API.post(
          '/products',
          productData
        )

        setProducts((previous) => [
          ...previous,
          response.data
        ])

        alert('Product added successfully!')
      }

      resetForm()

    } catch (err) {
      alert('Unable to save product. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (product) => {
    setEditingId(product.id)

    setFormData({
      name: product.name || '',
      category: product.category || '',
      price: product.price ?? '',
      quantity: product.quantity ?? '',
      image: product.image || '',
      description: product.description || ''
    })

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this product?'
    )

    if (!confirmDelete) return

    try {
      await API.delete(`/products/${id}`)

      setProducts((previous) =>
        previous.filter(
          (product) => String(product.id) !== String(id)
        )
      )

      if (String(editingId) === String(id)) {
        resetForm()
      }

      alert('Product deleted successfully!')

    } catch (err) {
      alert('Unable to delete product. Please try again.')
    }
  }

  return (
    <div className="manage-products-page">

      <h1>Manage Products</h1>

      <p>Add, edit and delete grocery products in FreshMart.</p>

      <div className="manage-products-container">

        <h2>
          {editingId !== null ? 'Edit Product' : 'Add New Product'}
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="category"
            placeholder="Product Category"
            value={formData.category}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Product Price"
            value={formData.price}
            onChange={handleChange}
            min="0.01"
            step="0.01"
            required
          />

          <input
            type="number"
            name="quantity"
            placeholder="Product Quantity"
            value={formData.quantity}
            onChange={handleChange}
            min="0"
            step="1"
            required
          />

          <input
            type="url"
            name="image"
            placeholder="Product Image URL"
            value={formData.image}
            onChange={handleChange}
          />

          <textarea
            name="description"
            placeholder="Product Description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
          />

          <button type="submit" disabled={saving}>
            {saving
              ? 'Saving...'
              : editingId !== null
                ? 'Update Product'
                : 'Add Product'}
          </button>

          {editingId !== null && (
            <button
              type="button"
              onClick={resetForm}
              disabled={saving}
            >
              Cancel Edit
            </button>
          )}

        </form>
      </div>

      <div className="products-list">

        <h2>All Products ({products.length})</h2>

        {error && (
          <p className="products-error">{error}</p>
        )}

        {loading ? (
          <p>Loading products...</p>
        ) : products.length === 0 ? (
          <p>No products available.</p>
        ) : (

          <div className="products-grid">

            {products.map((product) => (

              <div className="admin-product-card" key={product.id}>

                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                  />
                ) : (
                  <p>No Image Available</p>
                )}

                <h3>{product.name}</h3>

                <p>Category: {product.category}</p>

                <p>Price: ₹{product.price}</p>

                <p>Quantity: {product.quantity}</p>

                <p>{product.description}</p>

                <button
                  onClick={() => handleEdit(product)}
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(product.id)}
                >
                  Delete
                </button>

              </div>

            ))}

          </div>
        )}

      </div>

    </div>
  )
}

export default ManageProducts
