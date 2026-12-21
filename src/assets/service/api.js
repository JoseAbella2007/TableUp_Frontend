import axios from "axios";
import { obtenerToken, borrarSesion } from "./sesion";
import { RUTAS } from "../routes/rutas";
import { analizarError } from "../utils/errores";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use((config) => {
  const token = obtenerToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const alRecibirError = (error) => {
  error.info = analizarError(error);
  if (error.response?.status === 401 && obtenerToken()) {
    borrarSesion();
    window.location.assign(`${RUTAS.LOGIN}?sesion=expirada`);
  }
  return Promise.reject(error);
};

api.interceptors.response.use((respuesta) => respuesta, alRecibirError);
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

export default api;
