import { products } from "../data/products"
import ProductCard from "../features/products/ProductCard"
import type { Product } from "../types/product"

export default function Home() {
  return (
    <section className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
      {products.map((product: Product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </section>
  )
}
