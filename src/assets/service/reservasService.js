import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000/api";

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