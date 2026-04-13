import { NavLink, Outlet } from 'react-router-dom';
import Footer from './Footer.jsx';

function Layout() {
  const getLinkClass = ({ isActive }) => (isActive ? 'btn btn-primary' : 'btn btn-secondary');

  return (
    <>
      <header className="page-nav">
        <nav className="hero-nav container">
          <button className="nav-toggle" aria-label="Abrir menú">
            <span></span>
            <span></span>
            <span></span>
          </button>
          <div className="brand">EMPELLÓN</div>
          <div className="nav-actions">
            <NavLink to="/" className={getLinkClass} end>
              INICIO
            </NavLink>
            <NavLink to="/cartas" className={getLinkClass}>
              CARTAS
            </NavLink>
            <NavLink to="/reservas" className={getLinkClass}>
              RESERVA
            </NavLink>
            <NavLink to="/reservas-list" className={getLinkClass}>
              VER RESERVAS
            </NavLink>
          </div>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <Footer />
    </>
  );
}

export default Layout;
