import api from "./api";

export const listarMesas = async () => {
  const { data } = await api.get("/mesas");
  return data;
};

export const crearMesa = async (mesa) => {
  const { data } = await api.post("/mesas", mesa);
  return data.mesa;
};

export const editarMesa = async (id, mesa) => {
  const { data } = await api.put(`/mesas/${id}`, mesa);
  return data.mesa;
};

export const cambiarEstadoMesa = async (id, activa) => {
  const { data } = await api.put(`/mesas/${id}`, { activa });
  return data.mesa;
};

export const eliminarMesa = async (id) => {
  await api.delete(`/mesas/${id}`);
};

export const obtenerPlanoMesas = async ({ fecha, horario, comensales }) => {
  const { data } = await api.get("/mesas/plano", { params: { fecha, horario, comensales } });
  return data.mesas;
};
