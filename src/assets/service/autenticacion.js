import api from "./api";

export const registrarUsuario = async (datos) => {
const respuesta = await api.post("/autenticacion/registro", datos);
return respuesta.data;
};

export const iniciarSesion = async (datos) => {
const respuesta = await api.post("/autenticacion/login", datos);
return respuesta.data;
};

export const restablecerContrasena = async (token, contraseña) => {
    const respuesta = await api.post(
        `/autenticacion/restablecer-contrasena/${token}`,
        { contraseña }
    );

    return respuesta.data;
};
export const solicitarRecuperacion = async (correo) => {
    const respuesta = await api.post(
        "/autenticacion/recuperar-contrasena",
        { correo }
    );

    return respuesta.data;
};