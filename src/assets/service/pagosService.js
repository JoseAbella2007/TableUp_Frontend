import api from "./api";


export const crearPreferenciaPago = async (reservaId) => {
  const respuesta = await api.post("/pagos/preferencia", {
    reservaId,
  });

  return respuesta.data;
};

export const obtenerConfigSena = async () => {
  const respuesta = await api.get("/pagos/config");
  return respuesta.data;
};

export const verificarPago = async (reservaId, pago, orden) => {
  const respuesta = await api.get(
    `/pagos/verificar/${encodeURIComponent(reservaId)}`,
    {
      params: { ...(pago ? { pago } : {}), ...(orden ? { orden } : {}) },
    }
  );

  return respuesta.data;
};