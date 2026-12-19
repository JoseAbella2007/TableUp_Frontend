import api from "./api";

// Solicitar la preferencia de pago de una reserva.
export const crearPreferenciaPago = async (reservaId) => {
  const respuesta = await api.post("/pagos/preferencia", {
    reservaId,
  });

  return respuesta.data;
};

// Configuración pública de la seña: si está activa y cuánto se cobra por comensal.
export const obtenerConfigSena = async () => {
  const respuesta = await api.get("/pagos/config");
  return respuesta.data;
};

// Consultar el estado real del pago en el backend.
// "orden" es el merchant_order_id que manda Mercado Pago al volver (opcional).
export const verificarPago = async (reservaId, pago, orden) => {
  const respuesta = await api.get(
    `/pagos/verificar/${encodeURIComponent(reservaId)}`,
    {
      params: { ...(pago ? { pago } : {}), ...(orden ? { orden } : {}) },
    }
  );

  return respuesta.data;
};