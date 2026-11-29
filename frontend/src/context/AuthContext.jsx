import { createContext, useContext, useState, useEffect } from 'react';
import { apiUsuarios } from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);

  // Al iniciar o recargar la página (F5), recupera la sesión guardada
  useEffect(() => {
    const token = localStorage.getItem('token');
    const usuarioGuardado = localStorage.getItem('usuario');

    if (token && usuarioGuardado) {
      setUsuario(JSON.parse(usuarioGuardado));
    }
    setCargando(false);
  }, []);

  const login = async (email, password) => {
    const { data } = await apiUsuarios.post('/auth/login', { email, password });
    // data contiene: { token, id, nombre, email, rol }
    localStorage.setItem('token', data.token);
    localStorage.setItem('usuario', JSON.stringify(data));
    setUsuario(data);
    return data;
  };

  const register = async (datosRegistro) => {
    const { data } = await apiUsuarios.post('/auth/register', datosRegistro);
    localStorage.setItem('token', data.token);
    localStorage.setItem('usuario', JSON.stringify(data));
    setUsuario(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    setUsuario(null);
  };

  return (
    <AuthContext.Provider value={{ usuario, cargando, login, register, logout }}>
      {!cargando && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);