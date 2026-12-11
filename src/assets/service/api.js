import axios from "axios";
import { obtenerToken, borrarSesion } from "./sesion";
import { RUTAS } from "../routes/rutas";
import { analizarError } from "../utils/errores";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Antes de cada pedido: si hay sesión, se agrega el token en el header Authorization.
api.interceptors.request.use((config) => {
  const token = obtenerToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Interceptor de respuestas: centraliza el manejo de errores de toda la app.
// 1) A cada error le agrega "error.info" con el mensaje para la persona (utils/errores.js),
//    así cada pantalla solo tiene que mostrarlo.
// 2) Un 401 con sesión iniciada significa que el token venció o no es válido:
//    se borra la sesión y se manda al login, que muestra "Tu sesión venció, iniciá sesión de nuevo"
//    (la página se recarga, así el contexto arranca limpio).
const alRecibirError = (error) => {
  error.info = analizarError(error);
  if (error.response?.status === 401 && obtenerToken()) {
    borrarSesion();
    window.location.assign(`${RUTAS.LOGIN}?sesion=expirada`);
  }
  return Promise.reject(error);
};

api.interceptors.response.use((respuesta) => respuesta, alRecibirError);
// También para los servicios que usan axios directo (por ejemplo, el de reservas).
axios.interceptors.response.use((respuesta) => respuesta, alRecibirError);

export const iniciarSesion = async (datos) => {
    const respuesta = await api.post(
        "/autenticacion/login",
        datos
    );

    return respuesta.data;
};

export const registrarUsuario = async (datos) => {
    const respuesta = await api.post(
        "/autenticacion/registro",
        datos
    );

    return respuesta.data;
};
console.log("URL del backend:", import.meta.env.VITE_API_URL);

export default api;
