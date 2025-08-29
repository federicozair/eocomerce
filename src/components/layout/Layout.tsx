import { Outlet, Link } from 'react-router-dom';

export default function Layout() {
  return (
    <>
      <header>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1>FedeCommerce</h1>
          <nav>
            <Link to="/">Inicio</Link>
            <Link to="/catalog">Catálogo</Link>
            <Link to="/checkout">Checkout</Link>
          </nav>
        </div>
      </header>

      <main className="container">
        <Outlet />
      </main>

      <footer>
        <div className="container" style={{ textAlign: 'center', padding: '1rem', backgroundColor: '#f4f4f4', marginTop: '2rem' }}>
          <p>&copy; 2025 FedeCommerce. Todos los derechos reservados.</p>
        </div>
      </footer>
    </>
  );
}
