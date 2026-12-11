import axios from "axios";
import { obtenerToken, borrarSesion } from "./sesion";
import { RUTAS } from "../routes/rutas";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Antes de cada pedido: si hay sesión, se agrega el token en el header Authorization.
api.interceptors.request.use((config) => {
  const token = obtenerToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Un 401 con sesión iniciada significa que el token venció o no es válido:
// se borra la sesión y se manda al login (la página se recarga, así el contexto arranca limpio).
const alRecibirError = (error) => {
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
