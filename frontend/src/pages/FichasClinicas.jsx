import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiClinica } from '../services/api';

export default function FichasClinicas() {
  const { usuario, logout } = useAuth();
  const puedeEditar = usuario.rol === 'ADMINISTRADOR' || usuario.rol === 'RECEPCIONISTA';

  const [mascotas, setMascotas] = useState([]);
  const [mascotaId, setMascotaId] = useState('');
  const [fichas, setFichas] = useState([]);
  const [mensaje, setMensaje] = useState('');

  // Formulario para nueva ficha clínica
  const [form, setForm] = useState({
    fechaAtencion: new Date().toISOString().split('T')[0],
    diagnostico: '',
    tratamientoMedicamentos: '',
    vacunaAplicada: '',
    fechaProximaVacuna: '',
    veterinarioNombre: '',
  });

  // 1. Cargar mascotas según el rol
  useEffect(() => {
    const cargarMascotas = async () => {
      try {
        const endpoint = puedeEditar ? '/mascotas' : `/mascotas/dueno/${usuario.id}`;
        const { data } = await apiClinica.get(endpoint);
        setMascotas(data);
        if (data.length > 0) {
          setMascotaId(String(data[0].id));
        }
      } catch (err) {
        console.error('Error cargando mascotas:', err);
      }
    };
    cargarMascotas();
  }, [puedeEditar, usuario.id]);

  // 2. Cargar fichas cada vez que cambia la mascota seleccionada
  const cargarFichas = async (id) => {
    if (!id) return;
    try {
      const { data } = await apiClinica.get(`/fichas/mascota/${id}`);
      setFichas(data);
    } catch (err) {
      console.error('Error cargando fichas clínicas:', err);
    }
  };

  useEffect(() => {
    cargarFichas(mascotaId);
  }, [mascotaId]);

  // 3. Registrar nueva ficha clínica (solo Admin / Recepcionista)
  const crearFicha = async (e) => {
    e.preventDefault();
    setMensaje('');
    if (!mascotaId) return alert('Selecciona una mascota primero.');

    try {
      await apiClinica.post('/fichas', {
        mascota: { id: Number(mascotaId) },
        fechaAtencion: form.fechaAtencion,
        diagnostico: form.diagnostico,
        tratamientoMedicamentos: form.tratamientoMedicamentos,
        vacunaAplicada: form.vacunaAplicada || null,
        fechaProximaVacuna: form.fechaProximaVacuna || null,
        veterinarioNombre: form.veterinarioNombre,
      });

      setMensaje('Ficha clínica registrada correctamente.');
      setForm({
        fechaAtencion: new Date().toISOString().split('T')[0],
        diagnostico: '',
        tratamientoMedicamentos: '',
        vacunaAplicada: '',
        fechaProximaVacuna: '',
        veterinarioNombre: '',
      });
      cargarFichas(mascotaId);
    } catch (err) {
      setMensaje('Error al registrar la ficha clínica.');
      console.error(err);
    }
  };

  return (
    <div style={{ maxWidth: '950px', margin: '30px auto', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Fichas Clínicas - Veterinaria San Marcos</h2>
        <button onClick={logout}>Cerrar sesión</button>
      </header>

      <hr />

      {/* Selector de mascota */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ marginRight: '10px', fontWeight: 'bold' }}>Mascota:</label>
        <select
          value={mascotaId}
          onChange={(e) => setMascotaId(e.target.value)}
          style={{ padding: '6px', minWidth: '250px' }}
        >
          {mascotas.length === 0 && <option value="">No hay mascotas registradas</option>}
          {mascotas.map((m) => (
            <option key={m.id} value={m.id}>
              {m.nombre} ({m.especie}) - ID #{m.id}
            </option>
          ))}
        </select>
      </div>

      {/* Formulario visible solo para ADMINISTRADOR y RECEPCIONISTA */}
      {puedeEditar && mascotaId && (
        <div style={{ border: '1px solid #ccc', padding: '16px', marginBottom: '25px', borderRadius: '6px' }}>
          <h3>Registrar Atención / Vacuna</h3>
          {mensaje && <p><strong>{mensaje}</strong></p>}

          <form onSubmit={crearFicha} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label>Fecha de Atención</label>
              <input
                type="date"
                value={form.fechaAtencion}
                onChange={(e) => setForm({ ...form, fechaAtencion: e.target.value })}
                required
                style={{ width: '100%', padding: '6px' }}
              />
            </div>

            <div>
              <label>Veterinario</label>
              <input
                placeholder="Ej: Dra. Camila Soto"
                value={form.veterinarioNombre}
                onChange={(e) => setForm({ ...form, veterinarioNombre: e.target.value })}
                required
                style={{ width: '100%', padding: '6px' }}
              />
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <label>Diagnóstico</label>
              <input
                placeholder="Ej: Control sano / Otitis leve"
                value={form.diagnostico}
                onChange={(e) => setForm({ ...form, diagnostico: e.target.value })}
                required
                style={{ width: '100%', padding: '6px' }}
              />
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <label>Tratamiento y Medicamentos</label>
              <input
                placeholder="Ej: Gotas óticas cada 12 horas por 7 días"
                value={form.tratamientoMedicamentos}
                onChange={(e) => setForm({ ...form, tratamientoMedicamentos: e.target.value })}
                style={{ width: '100%', padding: '6px' }}
              />
            </div>

            <div>
              <label>Vacuna Aplicada (opcional)</label>
              <input
                placeholder="Ej: Antirrábica / Óctuple"
                value={form.vacunaAplicada}
                onChange={(e) => setForm({ ...form, vacunaAplicada: e.target.value })}
                style={{ width: '100%', padding: '6px' }}
              />
            </div>

            <div>
              <label>Próxima Vacuna (opcional)</label>
              <input
                type="date"
                value={form.fechaProximaVacuna}
                onChange={(e) => setForm({ ...form, fechaProximaVacuna: e.target.value })}
                style={{ width: '100%', padding: '6px' }}
              />
            </div>

            <div style={{ gridColumn: '1 / -1', marginTop: '8px' }}>
              <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
                Guardar Ficha Clínica
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tabla de historial médico */}
      <h3>Historial Médico</h3>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Diagnóstico</th>
            <th>Tratamiento</th>
            <th>Vacuna</th>
            <th>Próx. Vacuna</th>
            <th>Veterinario</th>
          </tr>
        </thead>
        <tbody>
          {fichas.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ textAlign: 'center' }}>
                No hay fichas clínicas registradas para esta mascota.
              </td>
            </tr>
          ) : (
            fichas.map((f) => (
              <tr key={f.id}>
                <td>{f.fechaAtencion}</td>
                <td><strong>{f.diagnostico}</strong></td>
                <td>{f.tratamientoMedicamentos || '-'}</td>
                <td>{f.vacunaAplicada || '-'}</td>
                <td>{f.fechaProximaVacuna || '-'}</td>
                <td>{f.veterinarioNombre || '-'}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}