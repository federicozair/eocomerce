import { useEffect, useState } from "react"
import { getProducts, type Product } from "./api"
import ProductCard from "./ProductCard"

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getProducts()
      .then(data => {
        if (Array.isArray(data)) {
          setProducts(data)
        } else {
          setError("La respuesta no es una lista de productos.")
        }
      })
      .catch(() => setError("Error al cargar productos."))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="spinner-lg" />
  if (error) return <div className="container"><p>{error}</p></div>

  return (
    <div className="container">
      <h2 className="section-title">Novedades</h2>
      <div className="product-grid">
        {products.map(p => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
    </div>
  )
}
