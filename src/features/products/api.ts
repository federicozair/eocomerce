import axios from "axios"

const instance = axios.create({
  baseURL: "http://localhost:5173/api", 
  withCredentials: false, 
  headers: {
    "Content-Type": "application/json"
  }
})

export default instance

export type Product = {
  _id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  stock: number
}

export const getProducts = async (): Promise<Product[]> => {
  const { data } = await axios.get("/products")
  return data
}

export const getProduct = async (id: string): Promise<Product> => {
  const { data } = await axios.get(`/products/${id}`)
  return data
}
