import { RootState } from '@app/store'

export const selectCartItems = (s: RootState) => s.cart.items
export const selectCartCount = (s: RootState) => s.cart.items.reduce((acc, i) => acc + i.quantity, 0)
export const selectCartTotal = (s: RootState) => s.cart.items.reduce((acc, i) => acc + i.price * i.quantity, 0)
