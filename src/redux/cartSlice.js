import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',

  initialState: {
    items: []
  },

  reducers: {
    addToCart: (state, action) => {
      const product = action.payload.product
        ? action.payload.product
        : action.payload

      const requestedQuantity = action.payload.product
        ? Number(action.payload.quantity || 1)
        : 1

      const stockLimit = Number(product.quantity || 0)

      if (stockLimit <= 0) return

      const existingProduct = state.items.find(
        (item) => String(item.id) === String(product.id)
      )

      if (existingProduct) {
        const newQuantity = existingProduct.quantity + requestedQuantity

        if (newQuantity <= existingProduct.stockLimit) {
          existingProduct.quantity = newQuantity
        }
      } else {
        state.items.push({
          ...product,
          stockLimit,
          quantity: Math.min(requestedQuantity, stockLimit)
        })
      }
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => String(item.id) !== String(action.payload)
      )
    },

    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload

      const product = state.items.find(
        (item) => String(item.id) === String(id)
      )

      if (!product) return

      if (quantity <= 0) {
        state.items = state.items.filter(
          (item) => String(item.id) !== String(id)
        )
      } else if (quantity <= product.stockLimit) {
        product.quantity = quantity
      }
    },

    clearCart: (state) => {
      state.items = []
    }
  }
})

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart
} = cartSlice.actions

export default cartSlice.reducer