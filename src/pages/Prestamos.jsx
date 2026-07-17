import { useState } from 'react';
import { API_PRESTAMOS } from '../config.js';

export default function Prestamos() {
  const [prestamos, setPrestamos] = useState([]);
  const [usuarioId, setUsuarioId] = useState('');
  const [libroId, setLibroId] = useState('');
  const [fecha, setFecha] = useState('');

  const getPrestamos = async () => {
    try {
      const res = await fetch(API_PRESTAMOS);
      if (!res.ok) throw new Error('Error al obtener los préstamos.');
      const data = await res.json();
      setPrestamos(data);
    } catch (err) {
      alert(err.message);
    }
  };

  const limpiar = () => setPrestamos([]);

  const agregarPrestamo = async () => {
    if (!usuarioId || !libroId) {
      alert('Por favor, llena usuario_id y libro_id.');
      return;
    }
    try {
      const body = {
        usuario_id: parseInt(usuarioId),
        libro_id: parseInt(libroId),
      };
      if (fecha) body.fecha_prestamo = fecha;

      const res = await fetch(API_PRESTAMOS, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error('Error al conectar con el servidor.');
      alert('Préstamo agregado con éxito');
      setUsuarioId('');
      setLibroId('');
      setFecha('');
      getPrestamos();
    } catch (err) {
      alert(err.message);
    }
  };

  const eliminarPrestamo = async (id) => {
    try {
      const res = await fetch(`${API_PRESTAMOS}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('No se pudo eliminar el préstamo.');
      getPrestamos();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
      <div className="row">
        {prestamos.map((prestamo) => (
          <div className="col-12 col-sm-6 col-md-3" key={prestamo.id}>
            <div className="card mb-4 shadow">
              <div className="card-body">
                <h6>Usuario ID: {prestamo.usuario_id}</h6>
                <h6>Libro ID: {prestamo.libro_id}</h6>
                <h6 className="text-muted">Fecha: {prestamo.fecha_prestamo}</h6>
              </div>
              <div className="card-footer bg-white d-flex justify-content-end">
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => eliminarPrestamo(prestamo.id)}
                >
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row">
        <div className="col-12 col-lg-4">
          <div className="d-flex justify-content-between p-5">
            <button className="btn btn-outline-success" onClick={limpiar}>
              <i className="bi bi-arrow-counterclockwise fw-bold fs-5 pe-2"></i> Limpiar
            </button>
            <button className="btn btn-outline-primary" onClick={getPrestamos}>
              <i className="bi bi-arrow-left-right fw-bold fs-5 pe-2"></i> Ver préstamos
            </button>
          </div>
        </div>

        <div className="row g-3 mt-5">
          <div className="col-3">
            <input
              className="form-control"
              type="number"
              placeholder="ID de usuario"
              value={usuarioId}
              onChange={(e) => setUsuarioId(e.target.value)}
            />
          </div>
          <div className="col-3">
            <input
              className="form-control"
              type="number"
              placeholder="ID de libro"
              value={libroId}
              onChange={(e) => setLibroId(e.target.value)}
            />
          </div>
          <div className="col-3">
            <input
              className="form-control"
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
            />
          </div>
          <div className="col-3">
            <button className="btn btn-sm btn-outline-primary" onClick={agregarPrestamo}>
              <i className="bi bi-save fw-bold fs-5 pe-2"></i> Guardar
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
