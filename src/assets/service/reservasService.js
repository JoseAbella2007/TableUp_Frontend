import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000/api";

// ======================================================
// CARD 2 - MIS RESERVAS
// ======================================================

// Obtener las reservas del usuario autenticado.
export const obtenerMisReservas = async (token) => {
  const respuesta = await axios.get(
    `${API_URL}/reservas/mias`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return respuesta.data;
};

// Cancelar una reserva propia.
export const cancelarReserva = async (id, token) => {
  const respuesta = await axios.patch(
    `${API_URL}/reservas/${id}/cancelar`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return respuesta.data;
};

// ======================================================
// CARD 5 - PÁGINA DE RESERVAS
// ======================================================

// Consultar horarios disponibles según fecha y comensales.
export const obtenerDisponibilidad = async (fecha, comensales) => {
  const respuesta = await axios.get(
    `${API_URL}/reservas/disponibilidad`,
    {
      params: {
        fecha,
        comensales,
      },
    }
  );

  return respuesta.data;
};

// Crear una reserva para el usuario autenticado.
// "mesa" es opcional: el _id de la mesa elegida en el plano.
// Si no se manda, el back asigna una mesa disponible.
export const crearReserva = async (
  { fecha, horario, comensales, mesa = null },
  token
) => {
  const respuesta = await axios.post(
    `${API_URL}/reservas`,
    {
      fecha,
      horario,
      comensales,
      ...(mesa && { mesa }),
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return respuesta.data;
};