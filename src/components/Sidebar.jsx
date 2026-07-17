import { NavLink } from 'react-router-dom';

const linkClass = ({ isActive }) =>
  'nav-link' + (isActive ? ' active' : '');

export default function Sidebar() {
  return (
    <aside
      className="col-8 col-sm-6 col-md-3 col-lg-3 col-xl-2 d-none d-lg-block show"
      style={{
        position: 'fixed',
        top: 0,
        bottom: 0,
        left: 0,
        borderRight: '1px solid var(--bs-border-color-translucent)',
        marginTop: 70,
        padding: '15px 0 0',
        zIndex: 999,
        overflowY: 'auto',
      }}
    >
      <div className="px-3">
        <nav>
          <ul className="nav nav-pills flex-column mb-auto">
            <li className="nav-item">
              <NavLink className={linkClass} to="/">
                <i className="bi bi-house fw-bold fs-5 pe-2"></i> Inicio
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={linkClass} to="/libros">
                <i className="bi bi-book fw-bold fs-5 pe-2"></i> Libros
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={linkClass} to="/autores">
                <i className="bi bi-person-badge fw-bold fs-5 pe-2"></i> Autores
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={linkClass} to="/usuarios">
                <i className="bi bi-people fw-bold fs-5 pe-2"></i> Usuarios
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={linkClass} to="/prestamos">
                <i className="bi bi-arrow-left-right fw-bold fs-5 pe-2"></i> Préstamos
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </aside>
  );
}
