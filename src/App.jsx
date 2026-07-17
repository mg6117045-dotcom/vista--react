import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import Inicio from './pages/Inicio.jsx';
import Libros from './pages/Libros.jsx';
import Autores from './pages/Autores.jsx';
import Usuarios from './pages/Usuarios.jsx';
import Prestamos from './pages/Prestamos.jsx';

export default function App() {
  return (
    <>
      <header>
        <div className="px-3 py-2 text-bg-primary border-bottom">
          <div className="container">
            <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start">
              <span className="d-flex align-items-center my-2 my-lg-0 me-lg-auto text-white text-decoration-none">
                <i className="bi bi-book fw-bold fs-5 pe-2"></i> Biblioteca
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="container-fluid">
        <div className="row mt-5">
          <Sidebar />
          <main className="col-lg-9 col-xl-10 offset-lg-3 offset-xl-2">
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/libros" element={<Libros />} />
              <Route path="/autores" element={<Autores />} />
              <Route path="/usuarios" element={<Usuarios />} />
              <Route path="/prestamos" element={<Prestamos />} />
            </Routes>
          </main>
        </div>
      </div>
    </>
  );
}
