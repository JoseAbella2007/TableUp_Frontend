import api from "./api";

export const enviarMensajeContacto = async ({ nombre, correo, mensaje }) => {
  const { data } = await api.post("/contacto", {
    nombre: nombre.trim(),
    correo: correo.trim(),
    mensaje: mensaje.trim(),
  });
  return data;
};
