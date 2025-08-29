import { useAppDispatch, useAppSelector } from '@app/store'
import { selectCartItems, selectCartTotal } from './selectors'
import { removeFromCart, setQuantity, clearCart } from './cartSlice'
import { formatCurrency } from '@lib/currency'
import Button from '@components/ui/Button'

export default function CartPanel() {
  const items = useAppSelector(selectCartItems)
  const total = useAppSelector(selectCartTotal)
  const dispatch = useAppDispatch()

  if (!items.length) return <div>Tu carrito está vacío</div>

  return (
    <div>
      <h3>Carrito</h3>
      <ul>
        {items.map(i => (
          <li key={i.productId} style={{ marginBottom: 8 }}>
            {i.name} — {formatCurrency(i.price)} x{' '}
            <input
              type="number"
              min={1}
              value={i.quantity}
              onChange={e => dispatch(setQuantity({ productId: i.productId, quantity: Number(e.target.value) }))}
              style={{ width: 60 }}
            />
            <Button onClick={() => dispatch(removeItem(i.productId))} variant="secondary" size="sm">Quitar</Button>
          </li>
        ))}
      </ul>
      <div>Total: {formatCurrency(total)}</div>
      <Button onClick={() => dispatch(clearCart({} as any))}>Vaciar</Button>
    </div>
  )
}
