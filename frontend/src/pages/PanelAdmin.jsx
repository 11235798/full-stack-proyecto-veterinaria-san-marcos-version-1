import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiUsuarios } from '../services/api';

export default function PanelAdmin() {
  const { usuario, logout } = useAuth();
  const [usuarios, setUsuarios] = useState([]);
  const [form, setForm] = useState({
    nombre: '',
    apellido: '',
    email: '',
    password: '',
    telefono: '',
    rol: 'RECEPCIONISTA',
  });
  const [mensaje, setMensaje] = useState('');

  const cargarUsuarios = async () => {
    try {
      const { data } = await apiUsuarios.get('/usuarios');
      setUsuarios(data);
    } catch (err) {
      console.error('Error cargando usuarios:', err);
    }
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const crearUsuario = async (e) => {
    e.preventDefault();
    setMensaje('');
    try {
      await apiUsuarios.post('/auth/register', form);
      setMensaje(`Usuario ${form.email} creado con rol ${form.rol}.`);
      setForm({ nombre: '', apellido: '', email: '', password: '', telefono: '', rol: 'RECEPCIONISTA' });
      cargarUsuarios();
    } catch (err) {
      setMensaje(err.response?.data?.error || 'Error al crear usuario');
    }
  };

  const toggleEstado = async (u) => {
    try {
      await apiUsuarios.put(`/usuarios/${u.id}/estado`, {
        activo: !u.activo,
      });
      cargarUsuarios();
    } catch (err) {
      alert('No se pudo actualizar el estado del usuario.');
    }
  };

  return (
    <div style={{ maxWidth: '900px', margin: '30px auto', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Panel de Administración - {usuario.nombre}</h2>
        <button onClick={logout}>Cerrar sesión</button>
      </header>

      <nav style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
        <Link to="/recepcion">Ir a Recepción</Link>
        <Link to="/mis-citas">Ir a Mis Citas</Link>
      </nav>

      <hr />

      <h3>1. Crear Nuevo Usuario</h3>
      {mensaje && <p><strong>{mensaje}</strong></p>}

      <form onSubmit={crearUsuario} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px' }}>
        <input
          placeholder="Nombre"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
          required
        />
        <input
          placeholder="Apellido"
          value={form.apellido}
          onChange={(e) => setForm({ ...form, apellido: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Correo"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
        <input
          placeholder="Teléfono"
          value={form.telefono}
          onChange={(e) => setForm({ ...form, telefono: e.target.value })}
        />
        <select value={form.rol} onChange={(e) => setForm({ ...form, rol: e.target.value })}>
          <option value="ADMINISTRADOR">ADMINISTRADOR</option>
          <option value="RECEPCIONISTA">RECEPCIONISTA</option>
          <option value="DUENO_MASCOTA">DUENO_MASCOTA</option>
        </select>
        <button type="submit">Crear Usuario</button>
      </form>

      <h3 style={{ marginTop: '30px' }}>2. Usuarios Registrados</h3>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Rol</th>
            <th>Estado</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.nombre} {u.apellido}</td>
              <td>{u.email}</td>
              <td>{u.rol}</td>
              <td>
                <strong style={{ color: u.activo ? 'green' : 'red' }}>
                  {u.activo ? 'Activo' : 'Inactivo'}
                </strong>
              </td>
              <td>
                {u.id !== usuario.id ? (
                  <button onClick={() => toggleEstado(u)}>
                    {u.activo ? 'Desactivar' : 'Activar'}
                  </button>
                ) : (
                  <em>Tu cuenta</em>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}