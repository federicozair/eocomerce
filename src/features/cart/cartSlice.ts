import { createSlice, PayloadAction } from "@reduxjs/toolkit"

export type CartItem = {
  productId: string
  name: string
  price: number
  image: string
  qty: number
}

type CartState = {
  items: CartItem[]
}

const initialState: CartState = {
  items: []
}

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<CartItem>) {
      const existing = state.items.find(i => i.productId === action.payload.productId)
      if (existing) {
        existing.qty += action.payload.qty
      } else {
        state.items.push(action.payload)
      }
    },
    removeFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter(i => i.productId !== action.payload)
    },
    setQuantity(state, action: PayloadAction<{ productId: string; qty: number }>) {
      const item = state.items.find(i => i.productId === action.payload.productId)
      if (item) item.qty = action.payload.qty
    },
    clearCart(state) {
      state.items = []
    }
  }
})

export const { addToCart, removeFromCart, setQuantity, clearCart } = cartSlice.actions
export default cartSlice.reducer
