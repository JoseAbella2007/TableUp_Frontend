import api from "./api";

export const registrarUsuario = async (datos) => {
const respuesta = await api.post("/autenticacion/registro", datos);
return respuesta.data;
};

export const iniciarSesion = async (datos) => {
const respuesta = await api.post("/autenticacion/login", datos);
return respuesta.data;
};