import { useState } from 'react';
import { API_LIBROS } from '../config.js';

export default function Libros() {
  const [libros, setLibros] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [autorId, setAutorId] = useState('');
  const [anio, setAnio] = useState('');

  const getLibros = async () => {
    try {
      const res = await fetch(API_LIBROS);
      if (!res.ok) throw new Error('Error al obtener los libros.');
      const data = await res.json();
      setLibros(data);
    } catch (err) {
      alert(err.message);
    }
  };

  const limpiar = () => setLibros([]);

  const agregarLibro = async () => {
    if (!titulo || !autorId) {
      alert('Por favor, llena al menos título y autor_id.');
      return;
    }
    try {
      const res = await fetch(API_LIBROS, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          titulo,
          autor_id: parseInt(autorId),
          anio: anio ? parseInt(anio) : null,
        }),
      });
      if (!res.ok) throw new Error('Error al conectar con el servidor.');
      alert('Libro agregado con éxito');
      setTitulo('');
      setAutorId('');
      setAnio('');
      getLibros();
    } catch (err) {
      alert(err.message);
    }
  };

  const eliminarLibro = async (id) => {
    try {
      const res = await fetch(`${API_LIBROS}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('No se pudo eliminar el libro.');
      getLibros();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
      <div className="row">
        {libros.map((libro) => (
          <div className="col-12 col-sm-6 col-md-3" key={libro.id}>
            <div className="card mb-4 shadow border-primary">
              <div className="card-body">
                <h5>{libro.titulo}</h5>
                <h6 className="text-muted">Autor ID: {libro.autor_id}</h6>
                <h6 className="text-muted">Año: {libro.anio ?? '-'}</h6>
              </div>
              <div className="card-footer bg-white d-flex justify-content-end">
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => eliminarLibro(libro.id)}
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
            <button className="btn btn-outline-primary" onClick={getLibros}>
              <i className="bi bi-book fw-bold fs-5 pe-2"></i> Ver libros
            </button>
          </div>
        </div>

        <div className="row g-3 mt-5">
          <div className="col-3">
            <input
              className="form-control"
              type="text"
              placeholder="Título"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
            />
          </div>
          <div className="col-3">
            <input
              className="form-control"
              type="number"
              placeholder="ID del autor"
              value={autorId}
              onChange={(e) => setAutorId(e.target.value)}
            />
          </div>
          <div className="col-3">
            <input
              className="form-control"
              type="number"
              placeholder="Año"
              value={anio}
              onChange={(e) => setAnio(e.target.value)}
            />
          </div>
          <div className="col-3">
            <button className="btn btn-sm btn-outline-primary" onClick={agregarLibro}>
              <i className="bi bi-save fw-bold fs-5 pe-2"></i> Guardar
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
