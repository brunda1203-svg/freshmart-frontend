
import { createSlice } from '@reduxjs/toolkit'

const favouritesSlice = createSlice({
  name: 'favourites',

  initialState: {
    items: []
  },

  reducers: {
    addToFavourites: (state, action) => {
      const product = action.payload

      const existingProduct = state.items.find(
        (item) => String(item.id) === String(product.id)
      )

      if (!existingProduct) {
        state.items.push(product)
      }
    },

    removeFromFavourites: (state, action) => {
      state.items = state.items.filter(
        (item) => String(item.id) !== String(action.payload)
      )
    },

    setFavourites: (state, action) => {
      state.items = Array.isArray(action.payload)
        ? action.payload
        : []
    },

    clearFavourites: (state) => {
      state.items = []
    }
  }
})

export const {
  addToFavourites,
  removeFromFavourites,
  setFavourites,
  clearFavourites
} = favouritesSlice.actions

export default favouritesSlice.reducer
