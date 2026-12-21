import api from "./api";


export const obtenerResenas = async ({ pagina = 1, limite = 6 } = {}) => {
  const { data } = await api.get("/resenas", { params: { pagina, limite } });
  return data; 
};

export const obtenerResumenResenas = async () => {
  const { data } = await api.get("/resenas/resumen");
  return data; 
};

export const obtenerMisResenas = async () => {
  const { data } = await api.get("/resenas/mias");
  return data.reservasResenadas ?? []; 
};

export const crearResena = async ({ reserva, estrellas, comentario }) => {
  const { data } = await api.post("/resenas", { reserva, estrellas, comentario: comentario.trim() });
  return data.resena;
};

export const obtenerResenasAdmin = async ({ pagina = 1, limite = 10 } = {}) => {
  const { data } = await api.get("/resenas/admin", { params: { pagina, limite } });
  return data;
};

export const cambiarVisibilidadResena = async (id, visible) => {
  const { data } = await api.patch(`/resenas/${id}/visibilidad`, { visible });
  return data.resena;
};

export const eliminarResena = async (id) => {
  const { data } = await api.delete(`/resenas/${id}`);
  return data;
};
