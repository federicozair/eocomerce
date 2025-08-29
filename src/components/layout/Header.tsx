import { Link } from 'react-router-dom'
import { useAppSelector } from '@app/store'
import { selectCartCount } from '@features/cart/selectors'

export default function Header() {
  const count = useAppSelector(selectCartCount)
  return (
    <header style={{ borderBottom: '1px solid #eee', padding: '12px 16px' }}>
      <nav style={{ display: 'flex', gap: 16, alignItems: 'center', maxWidth: 1100, margin: '0 auto' }}>
        <Link to="/">Inicio</Link>
        <Link to="/catalog">Catálogo</Link>
        <Link to="/checkout">Checkout</Link>
        <div style={{ marginLeft: 'auto' }}>🛒 {count}</div>
      </nav>
    </header>
  )
}
