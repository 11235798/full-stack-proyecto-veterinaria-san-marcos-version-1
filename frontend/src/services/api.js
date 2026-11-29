import axios from 'axios';

// Microservicio 1: Usuarios y Autenticación
export const apiUsuarios = axios.create({
  baseURL: 'http://localhost:8081/api/v1',
});

// Microservicio 2: Mascotas, Citas y Fichas Clínicas
export const apiClinica = axios.create({
  baseURL: 'http://localhost:8082/api/v1',
});

const agregarTokenInterceptor = (config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
};

apiUsuarios.interceptors.request.use(agregarTokenInterceptor);
apiClinica.interceptors.request.use(agregarTokenInterceptor);