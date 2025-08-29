import { fetchProducts, fetchProductById } from './api'

export const ProductsAPI = {
  list: fetchProducts,
  get: fetchProductById
}






