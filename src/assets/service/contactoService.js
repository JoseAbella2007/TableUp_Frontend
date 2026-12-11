import api from "./api";

// Envía un mensaje del formulario de contacto. El back lo guarda en la base (POST /api/contacto).
export const enviarMensajeContacto = async ({ nombre, correo, mensaje }) => {
  const { data } = await api.post("/contacto", {
    nombre: nombre.trim(),
    correo: correo.trim(),
    mensaje: mensaje.trim(),
  });
  return data;
};
