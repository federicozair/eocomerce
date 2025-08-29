import { Link } from "react-router-dom"
import type { Product } from "./api"
import { formatCurrency } from "@lib/currency"

type Props = { product: Product }

export default function ProductCard({ product }: Props) {
  return (
    <Link to={`/product/${product._id}`} className="card">
      <div className="card-media">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="badge">{product.category}</span>
      </div>
      <div className="card-body">
        <h3 className="card-title">{product.name}</h3>
        <p className="card-price">{formatCurrency(product.price)}</p>
      </div>
    </Link>
  )
}
