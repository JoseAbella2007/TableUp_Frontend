// Traduce un error de axios a un mensaje para la persona, según el código de estado.
// "accion" permite dar un texto distinto al 409 según qué se estaba haciendo.
export const MENSAJES_409 = {
  guardar: "Ya existe una mesa con ese nombre",
  eliminar: "No se puede eliminar: tiene reservas futuras. Podés desactivarla en su lugar.",
};

// El back puede mandar los errores como textos o como objetos { campo, mensaje }:
// los pasamos siempre a texto para poder mostrarlos.
const aTexto = (detalle) => (typeof detalle === "string" ? detalle : detalle?.mensaje ?? "");

export const analizarError = (error, accion = "guardar") => {
  const estado = error.response?.status;
  const datos = error.response?.data;

  switch (estado) {
    case 400:
      return {
        estado,
        titulo: "Revisá los datos",
        mensaje: datos?.mensaje ?? "Hay datos para corregir.",
        detalles: Array.isArray(datos?.errores) ? datos.errores.map(aTexto).filter(Boolean) : [],
      };
    case 401:
      return { estado, titulo: "Sesión vencida", mensaje: "Tu sesión venció. Volvé a iniciar sesión." };
    case 403:
      return { estado, titulo: "Sin permisos", mensaje: "No tenés permisos para esta acción" };
    case 404:
      return { estado, titulo: "No encontrada", mensaje: "La mesa ya no existe" };
    case 409:
      return { estado, titulo: "No se pudo completar", mensaje: MENSAJES_409[accion] ?? datos?.mensaje };
    default:
      // 500 o sin respuesta (back apagado, sin internet)
      return {
        estado: estado ?? 0,
        titulo: "Algo salió mal",
        mensaje: "No pudimos conectar con el servidor. Intentá de nuevo en unos segundos.",
        reintentable: true,
      };
  }
};
