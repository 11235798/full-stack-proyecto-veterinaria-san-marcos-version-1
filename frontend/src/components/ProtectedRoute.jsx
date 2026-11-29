import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, allowedRoles }) {
  const { usuario } = useAuth();

  // Si no hay sesión activa, redirige al login
  if (!usuario) {
    return <Navigate to="/login" replace />;
  }

  // Si la ruta exige roles específicos y el usuario no tiene permiso
  if (allowedRoles && !allowedRoles.includes(usuario.rol)) {
    return <Navigate to="/acceso-denegado" replace />;
  }

  return children;
}