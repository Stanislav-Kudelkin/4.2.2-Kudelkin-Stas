import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Product, CartItem } from '@/modules'

interface CartState {
  items: CartItem[]
}

const initialState: CartState = {
  items: [],
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (
      state,
      action: PayloadAction<{ product: Product; quantity?: number }>,
    ) => {
      const { product, quantity = 1 } = action.payload
      const same = state.items.find((item) => item.product.id === product.id)
      if (same) {
        state.items = state.items.map((item) =>
          item.product.id === product.id ? { ...item, quantity } : item,
        )
      } else {
        state.items.push({ product, quantity })
      }
    },

    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(
        (item) => item.product.id !== action.payload,
      )
    },

    updateCart: (
      state,
      action: PayloadAction<{ product: Product; newQuantity: number }>,
    ) => {
      const { product, newQuantity } = action.payload

      if (newQuantity < 1) {
        state.items = state.items.filter(
          (item) => item.product.id !== product.id,
        )
        return
      }

      const existingItem = state.items.find(
        (item) => item.product.id === product.id,
      )

      if (existingItem) {
        state.items = state.items.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: newQuantity }
            : item,
        )
      } else {
        state.items.push({ product, quantity: newQuantity })
      }
    },
  },
})

export default cartSlice.reducer

export const selectCartItems = (state: { cart: CartState }) => state.cart.items
export const selectCartTotal = (state: { cart: CartState }) =>
  state.cart.items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0,
  )

export const { addToCart, removeFromCart, updateCart } = cartSlice.actions
