import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiClinica } from '../services/api';

export default function MisCitas() {
  const { usuario, logout } = useAuth();
  const [mascotas, setMascotas] = useState([]);
  const [citas, setCitas] = useState([]);

  // Formulario de nueva mascota
  const [nombreMascota, setNombreMascota] = useState('');
  const [especie, setEspecie] = useState('Perro');

  // Formulario de nueva cita
  const [mascotaId, setMascotaId] = useState('');
  const [servicioSolicitado, setServicioSolicitado] = useState('Consulta general');
  const [fechaHoraSolicitada, setFechaHoraSolicitada] = useState('');
  const [motivo, setMotivo] = useState('');

  const cargarDatos = async () => {
    try {
      const [resMascotas, resCitas] = await Promise.all([
        apiClinica.get(`/mascotas/dueno/${usuario.id}`),
        apiClinica.get(`/citas/dueno/${usuario.id}`),
      ]);
      setMascotas(resMascotas.data);
      setCitas(resCitas.data);
      if (resMascotas.data.length > 0 && !mascotaId) {
        setMascotaId(resMascotas.data[0].id);
      }
    } catch (err) {
      console.error('Error cargando datos:', err);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const crearMascota = async (e) => {
    e.preventDefault();
    await apiClinica.post('/mascotas', {
      nombre: nombreMascota,
      especie,
      duenoId: usuario.id,
    });
    setNombreMascota('');
    cargarDatos();
  };

  const solicitarCita = async (e) => {
    e.preventDefault();
    if (!mascotaId) return alert('Primero registra una mascota.');

    await apiClinica.post('/citas', {
      mascota: { id: Number(mascotaId) },
      duenoId: usuario.id,
      servicioSolicitado,
      fechaHoraSolicitada,
      motivo,
    });
    setMotivo('');
    cargarDatos();
  };

  return (
    <div style={{ maxWidth: '800px', margin: '30px auto', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Mis Mascotas y Citas - {usuario.nombre}</h2>
        <button onClick={logout}>Cerrar sesión</button>
      </header>

      <hr />

      <h3>1. Registrar Mascota</h3>
      <form onSubmit={crearMascota} style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        <input
          placeholder="Nombre de la mascota"
          value={nombreMascota}
          onChange={(e) => setNombreMascota(e.target.value)}
          required
        />
        <select value={especie} onChange={(e) => setEspecie(e.target.value)}>
          <option value="Perro">Perro</option>
          <option value="Gato">Gato</option>
          <option value="Conejo">Conejo</option>
          <option value="Ave">Ave</option>
        </select>
        <button type="submit">Agregar</button>
      </form>

      <h3>2. Solicitar Nueva Cita</h3>
      <form onSubmit={solicitarCita} style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '400px' }}>
        <select value={mascotaId} onChange={(e) => setMascotaId(e.target.value)} required>
          <option value="">Selecciona una mascota</option>
          {mascotas.map((m) => (
            <option key={m.id} value={m.id}>
              {m.nombre} ({m.especie})
            </option>
          ))}
        </select>

        <select value={servicioSolicitado} onChange={(e) => setServicioSolicitado(e.target.value)}>
          <option value="Consulta general">Consulta general</option>
          <option value="Vacunación">Vacunación</option>
          <option value="Desparasitación">Desparasitación</option>
          <option value="Control de peso">Control de peso</option>
        </select>

        <input
          type="datetime-local"
          value={fechaHoraSolicitada}
          onChange={(e) => setFechaHoraSolicitada(e.target.value)}
          required
        />

        <input
          placeholder="Motivo de la consulta"
          value={motivo}
          onChange={(e) => setMotivo(e.target.value)}
        />

        <button type="submit">Solicitar Cita</button>
      </form>

      <h3 style={{ marginTop: '30px' }}>3. Historial de Citas</h3>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Mascota</th>
            <th>Servicio</th>
            <th>Fecha Solicitada</th>
            <th>Estado</th>
            <th>Observaciones</th>
          </tr>
        </thead>
        <tbody>
          {citas.map((c) => (
            <tr key={c.id}>
              <td>{c.mascota?.nombre}</td>
              <td>{c.servicioSolicitado}</td>
              <td>{c.fechaHoraSolicitada}</td>
              <td><strong>{c.estado}</strong></td>
              <td>{c.observacionesRecepcion || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}