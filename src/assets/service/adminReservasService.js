import api from "./api";

// Obtener todas las reservas.
// Permite filtrar por fecha y estado.
export const listarReservasAdmin = async (fecha = "", estado = "") => {
  const { data } = await api.get("/admin/reservas", {
    params: {
      ...(fecha && { fecha }),
      ...(estado && { estado }),
    },
  });

  return data;
};

// Modificar una reserva existente.
export const editarReservaAdmin = async (id, datos) => {
  const { data } = await api.put(`/admin/reservas/${id}`, datos);

  return data;
};

// Eliminar una reserva.
export const eliminarReservaAdmin = async (id) => {
  const { data } = await api.delete(`/admin/reservas/${id}`);

  return data;
};