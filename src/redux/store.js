import { configureStore } from '@reduxjs/toolkit'

import cartReducer from './cartSlice'
import favouritesReducer from './favouritesSlice'

const loadFavourites = () => {
  try {
    const user = JSON.parse(
      localStorage.getItem('freshmartUser') || 'null'
    )

    if (!user?.id) return []

    const saved = JSON.parse(
      localStorage.getItem(`freshmartFavourites_${user.id}`) || '[]'
    )

    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

const store = configureStore({
  reducer: {
    cart: cartReducer,
    favourites: favouritesReducer
  },

  preloadedState: {
    favourites: {
      items: loadFavourites()
    }
  }
})

store.subscribe(() => {
  try {
    const user = JSON.parse(
      localStorage.getItem('freshmartUser') || 'null'
    )

    if (user?.id) {
      localStorage.setItem(
        `freshmartFavourites_${user.id}`,
        JSON.stringify(store.getState().favourites.items)
      )
    }
  } catch {
    // Ignore storage errors
  }
})

export default store