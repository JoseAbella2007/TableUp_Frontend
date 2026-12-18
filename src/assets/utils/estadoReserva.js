export const obtenerEstadoReserva = (reserva) => {
  const estadoSena = reserva.sena?.estado;

  if (estadoSena === "vencida") {
    return { texto: "Cancelada por falta de pago", tipo: "error" };
  }

  if (reserva.estado === "cancelada") {
    return { texto: "Cancelada", tipo: "error" };
  }

  if (estadoSena === "pendiente") {
    return { texto: "Pendiente de pago", tipo: "pendiente" };
  }

  if (reserva.estado === "confirmada") {
    return { texto: "Confirmada", tipo: "exito" };
  }

  return { texto: reserva.estado || "Sin estado", tipo: "neutro" };
};

export const obtenerEstadoSena = (reserva) => {
  switch (reserva.sena?.estado) {
    case "pagada":
      return "Seña pagada";

    case "pendiente":
      return "Seña pendiente";

    case "vencida":
      return "Seña vencida";

    default:
      return "No requiere seña";
  }
};