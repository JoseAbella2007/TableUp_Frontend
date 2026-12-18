import api from "./api";

// Solicitar la preferencia de pago de una reserva.
export const crearPreferenciaPago = async (reservaId) => {
  const respuesta = await api.post("/pagos/preferencia", {
    reservaId,
  });

  return respuesta.data;
};

// Consultar el estado real del pago en el backend.
export const verificarPago = async (reservaId, pago) => {
  const respuesta = await api.get(
    `/pagos/verificar/${encodeURIComponent(reservaId)}`,
    {
      params: pago ? { pago } : {},
    }
  );

  return respuesta.data;
};