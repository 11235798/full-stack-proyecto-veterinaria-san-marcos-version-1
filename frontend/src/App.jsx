import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar'; // <-- 1. IMPORTAR NAVBAR
import Login from './pages/Login';
import PanelAdmin from './pages/PanelAdmin';
import PanelRecepcion from './pages/PanelRecepcion';
import MisCitas from './pages/MisCitas';
import FichasClinicas from './pages/FichasClinicas';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar /> {/* <-- 2. RENDERIZAR NAVBAR ARRIBA DE LAS RUTAS */}
        <Routes>
          {/* Redirige la raíz al login */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Rutas públicas */}
          <Route path="/login" element={<Login />} />
          <Route
            path="/acceso-denegado"
            element={<h2>No tienes permisos para ver esta sección.</h2>}
          />

          {/* Solo ADMINISTRADOR */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['ADMINISTRADOR']}>
                <PanelAdmin />
              </ProtectedRoute>
            }
          />

          {/* RECEPCIONISTA o ADMINISTRADOR */}
          <Route
            path="/recepcion"
            element={
              <ProtectedRoute allowedRoles={['RECEPCIONISTA', 'ADMINISTRADOR']}>
                <PanelRecepcion />
              </ProtectedRoute>
            }
          />

          {/* Cualquier usuario autenticado */}
          <Route
            path="/mis-citas"
            element={
              <ProtectedRoute allowedRoles={['DUENO_MASCOTA', 'RECEPCIONISTA', 'ADMINISTRADOR']}>
                <MisCitas />
              </ProtectedRoute>
            }
          />

          {/* Fichas clínicas */}
          <Route
            path="/fichas"
            element={
              <ProtectedRoute allowedRoles={['DUENO_MASCOTA', 'RECEPCIONISTA', 'ADMINISTRADOR']}>
                <FichasClinicas />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}