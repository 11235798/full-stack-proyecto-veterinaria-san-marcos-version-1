import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiClinica } from '../services/api';

export default function PanelRecepcion() {
  const { usuario, logout } = useAuth();
  const [citas, setCitas] = useState([]);

  const cargarCitas = async () => {
    try {
      const { data } = await apiClinica.get('/citas');
      setCitas(data);
    } catch (err) {
      console.error('Error al cargar citas:', err);
    }
  };

  useEffect(() => {
    cargarCitas();
  }, []);

  const cambiarEstado = async (cita, nuevoEstado) => {
    const observaciones = prompt('Observaciones para el dueño (opcional):', '') || '';
    try {
      await apiClinica.put(`/citas/${cita.id}/estado`, {
        estado: nuevoEstado,
        fechaHoraConfirmada: cita.fechaHoraSolicitada,
        observacionesRecepcion: observaciones,
      });
      cargarCitas();
    } catch (err) {
      alert('No se pudo actualizar el estado de la cita.');
    }
  };

  return (
    <div style={{ maxWidth: '900px', margin: '30px auto', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Panel de Recepción - {usuario.nombre}</h2>
        <button onClick={logout}>Cerrar sesión</button>
      </header>

      <hr />

      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Mascota</th>
            <th>Servicio</th>
            <th>Fecha Solicitada</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {citas.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.mascota?.nombre}</td>
              <td>{c.servicioSolicitado}</td>
              <td>{c.fechaHoraSolicitada}</td>
              <td><strong>{c.estado}</strong></td>
              <td style={{ display: 'flex', gap: '6px' }}>
                <button onClick={() => cambiarEstado(c, 'CONFIRMADA')}>Confirmar</button>
                <button onClick={() => cambiarEstado(c, 'CANCELADA')}>Cancelar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}