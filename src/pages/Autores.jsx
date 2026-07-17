import { useState } from 'react';
import { API_AUTORES } from '../config.js';

export default function Autores() {
  const [autores, setAutores] = useState([]);
  const [nombre, setNombre] = useState('');
  const [nacionalidad, setNacionalidad] = useState('');
  const [anioNacimiento, setAnioNacimiento] = useState('');

  const getAutores = async () => {
    try {
      const res = await fetch(API_AUTORES);
      if (!res.ok) throw new Error('Error al obtener los autores.');
      const data = await res.json();
      setAutores(data);
    } catch (err) {
      alert(err.message);
    }
  };

  const limpiar = () => setAutores([]);

  const agregarAutor = async () => {
    if (!nombre) {
      alert('Por favor, llena al menos el nombre.');
      return;
    }
    try {
      const res = await fetch(API_AUTORES, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre,
          nacionalidad: nacionalidad || null,
          anio_nacimiento: anioNacimiento ? parseInt(anioNacimiento) : null,
        }),
      });
      if (!res.ok) throw new Error('Error al conectar con el servidor.');
      alert('Autor agregado con éxito');
      setNombre('');
      setNacionalidad('');
      setAnioNacimiento('');
      getAutores();
    } catch (err) {
      alert(err.message);
    }
  };

  const eliminarAutor = async (id) => {
    try {
      const res = await fetch(`${API_AUTORES}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('No se pudo eliminar el autor.');
      getAutores();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
      <div className="row">
        {autores.map((autor) => (
          <div className="col-12 col-sm-6 col-md-3" key={autor.id}>
            <div className="card mb-4 shadow">
              <div className="card-body">
                <h5>{autor.nombre}</h5>
                <h6 className="text-muted">{autor.nacionalidad ?? '-'}</h6>
                <h6 className="text-muted">Nac.: {autor.anio_nacimiento ?? '-'}</h6>
              </div>
              <div className="card-footer bg-white d-flex justify-content-end">
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => eliminarAutor(autor.id)}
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
            <button className="btn btn-outline-primary" onClick={getAutores}>
              <i className="bi bi-person-badge fw-bold fs-5 pe-2"></i> Ver autores
            </button>
          </div>
        </div>

        <div className="row g-3 mt-5">
          <div className="col-3">
            <input
              className="form-control"
              type="text"
              placeholder="Nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </div>
          <div className="col-3">
            <input
              className="form-control"
              type="text"
              placeholder="Nacionalidad"
              value={nacionalidad}
              onChange={(e) => setNacionalidad(e.target.value)}
            />
          </div>
          <div className="col-3">
            <input
              className="form-control"
              type="number"
              placeholder="Año de nacimiento"
              value={anioNacimiento}
              onChange={(e) => setAnioNacimiento(e.target.value)}
            />
          </div>
          <div className="col-3">
            <button className="btn btn-sm btn-outline-primary" onClick={agregarAutor}>
              <i className="bi bi-save fw-bold fs-5 pe-2"></i> Guardar
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
