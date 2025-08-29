import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { getProduct, type Product } from "./api"
import { formatCurrency } from "@lib/currency"
import { useDispatch } from "react-redux"
import { addToCart } from "@features/cart/cartSlice"

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState<Product | null>(null)
  const [qty, setQty] = useState(1)
  const dispatch = useDispatch()

  useEffect(() => {
    if (id) {
      getProduct(id)
        .then(setProduct)
        .catch(err => console.error("Error al cargar producto:", err))
    }
  }, [id])

  const handleAdd = () => {
    if (!product) return
    dispatch(
      addToCart({
        productId: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
        qty
      })
    )
  }

  if (!product) {
    return <div className="spinner-lg">Cargando producto...</div>
  }

  return (
    <div className="container">
      <div className="product-detail">
        <div className="pd-media">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="pd-info">
          <span className="pd-category">{product.category}</span>
          <h1 className="pd-title">{product.name}</h1>
          <p className="pd-desc">{product.description}</p>
          <div className="pd-meta">
            <span className="pd-price">{formatCurrency(product.price)}</span>
            {product.stock > 0 ? (
              <span className="pd-stock in">En stock: {product.stock}</span>
            ) : (
              <span className="pd-stock out">Sin stock</span>
            )}
          </div>

          <div className="pd-actions">
            <label className="qty">
              Cantidad
              <input
                type="number"
                min={1}
                max={product.stock}
                value={qty}
                onChange={e =>
                  setQty(Math.max(1, Math.min(product.stock, Number(e.target.value))))
                }
              />
            </label>
            <button
              className="btn-primary"
              disabled={product.stock === 0}
              onClick={handleAdd}
            >
              Agregar al carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
