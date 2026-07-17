import { useState } from 'react';
import { API_USUARIOS } from '../config.js';

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');

  const getUsuarios = async () => {
    try {
      const res = await fetch(API_USUARIOS);
      if (!res.ok) throw new Error('Error al obtener los usuarios.');
      const data = await res.json();
      setUsuarios(data);
    } catch (err) {
      alert(err.message);
    }
  };

  const limpiar = () => setUsuarios([]);

  const agregarUsuario = async () => {
    if (!nombre || !email) {
      alert('Por favor, llena al menos nombre y email.');
      return;
    }
    try {
      const res = await fetch(API_USUARIOS, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre,
          email,
          telefono: telefono || null,
        }),
      });
      if (!res.ok) throw new Error('Error al conectar con el servidor.');
      alert('Usuario agregado con éxito');
      setNombre('');
      setEmail('');
      setTelefono('');
      getUsuarios();
    } catch (err) {
      alert(err.message);
    }
  };

  const eliminarUsuario = async (id) => {
    try {
      const res = await fetch(`${API_USUARIOS}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('No se pudo eliminar el usuario.');
      getUsuarios();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
      <div className="row">
        {usuarios.map((usuario) => (
          <div className="col-12 col-sm-6 col-md-3" key={usuario.id}>
            <div className="card mb-4 shadow">
              <div className="card-body">
                <h5>{usuario.nombre}</h5>
                <h6 className="text-muted">{usuario.email}</h6>
                <h6 className="text-muted">{usuario.telefono ?? '-'}</h6>
              </div>
              <div className="card-footer bg-white d-flex justify-content-end">
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => eliminarUsuario(usuario.id)}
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
            <button className="btn btn-outline-primary" onClick={getUsuarios}>
              <i className="bi bi-people fw-bold fs-5 pe-2"></i> Ver usuarios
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
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="col-3">
            <input
              className="form-control"
              type="text"
              placeholder="Teléfono"
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
            />
          </div>
          <div className="col-3">
            <button className="btn btn-sm btn-outline-primary" onClick={agregarUsuario}>
              <i className="bi bi-save fw-bold fs-5 pe-2"></i> Guardar
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
