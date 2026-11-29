import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  // No mostrar la barra si no hay sesión activa (ej: en /login)
  if (!usuario) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '12px 24px',
        backgroundColor: '#1e3a5f',
        color: '#ffffff',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <strong style={{ fontSize: '18px' }}>Veterinaria San Marcos</strong>

        {usuario.rol === 'ADMINISTRADOR' && (
          <Link to="/admin" style={linkStyle}>
            Administración
          </Link>
        )}

        {(usuario.rol === 'RECEPCIONISTA' || usuario.rol === 'ADMINISTRADOR') && (
          <Link to="/recepcion" style={linkStyle}>
            Recepción
          </Link>
        )}

        <Link to="/mis-citas" style={linkStyle}>
          Mis Citas
        </Link>

        <Link to="/fichas" style={linkStyle}>
          Fichas Clínicas
        </Link>
      </div>

      <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
        <span style={{ fontSize: '14px' }}>
          {usuario.nombre} ({usuario.rol})
        </span>
        <button
          onClick={handleLogout}
          style={{
            padding: '6px 12px',
            backgroundColor: '#e63946',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Cerrar sesión
        </button>
      </div>
    </nav>
  );
}

const linkStyle = {
  color: '#ffffff',
  textDecoration: 'none',
  fontWeight: 'bold',
};