import api from "./api";

export const listarReservasAdmin = async (fecha = "", estado = "") => {
  const { data } = await api.get("/admin/reservas", {
    params: {
      ...(fecha && { fecha }),
      ...(estado && { estado }),
    },
  });

  return data;
};

export const editarReservaAdmin = async (id, datos) => {
  const { data } = await api.put(`/admin/reservas/${id}`, datos);

  return data;
};

export const eliminarReservaAdmin = async (id) => {
  const { data } = await api.delete(`/admin/reservas/${id}`);

  return data;
};