// Todos los mensajes de error de la app en un solo lugar.
// Cada mensaje dice qué pasó ("mensaje") y qué puede hacer la persona ("accion").
// Los textos coinciden con los de la tabla de códigos del back (tarjeta 4).
export const MENSAJES = {
  400: {
    titulo: "Revisá los datos",
    mensaje: "Faltan campos o existen datos inválidos",
    accion: "Corregí los campos marcados y volvé a intentar.",
  },
  401: {
    titulo: "Sesión vencida",
    mensaje: "Tu sesión venció, iniciá sesión de nuevo",
    accion: "Ingresá con tu correo y contraseña para seguir.",
  },
  403: {
    titulo: "Sin permisos",
    mensaje: "No tenés permisos para esta acción",
    accion: "Si creés que es un error, ingresá con una cuenta que tenga acceso.",
  },
  404: {
    titulo: "No encontrado",
    mensaje: "No encontramos lo que buscabas",
    accion: "Puede que se haya borrado. Actualizá la página o volvé al inicio.",
  },
  409: {
    titulo: "No se pudo completar",
    mensaje: "La acción no se puede completar",
    accion: "Revisá la información y probá de otra forma.",
  },
  500: {
    titulo: "Algo salió mal",
    mensaje: "Algo salió mal de nuestro lado. Probá de nuevo en unos minutos",
    accion: "Si el problema sigue, escribinos desde la página de Contacto.",
  },
  0: {
    titulo: "Sin conexión",
    mensaje: "No pudimos conectar. Revisá tu conexión e intentá de nuevo",
    accion: "Fijate que tengas internet y tocá Reintentar.",
  },
};

// Ayuda extra para algunos 409, según qué se estaba haciendo.
const ACCIONES_409 = {
  eliminar: "Podés desactivarla en su lugar.",
};

// El back puede mandar los errores de cada campo como textos o como objetos { campo, mensaje }.
const aTexto = (detalle) => (typeof detalle === "string" ? detalle : (detalle?.mensaje ?? ""));

// Convierte un error de axios en { estado, titulo, mensaje, accion, detalles, reintentable }.
// "accion" (opcional) indica qué se estaba haciendo, para dar una ayuda más precisa.
export const analizarError = (error, accionEnCurso) => {
  // Si el interceptor de api.js ya lo analizó, se reutiliza.
  if (error?.info && !accionEnCurso) return error.info;

  const respuesta = error?.response;
  const datos = respuesta?.data;

  // Sin respuesta: el back está apagado, no hay internet o se cortó la conexión.
  if (!respuesta) return { estado: 0, ...MENSAJES[0], detalles: [], reintentable: true };

  const estado = respuesta.status;
  const base = MENSAJES[estado] ?? (estado >= 500 ? MENSAJES[500] : MENSAJES[400]);
  const info = { estado, ...base, detalles: [], reintentable: estado >= 500 };

  if (estado === 400 && Array.isArray(datos?.errores)) {
    info.detalles = datos.errores.map(aTexto).filter(Boolean);
  }
  // 404 y 409: se muestra el mensaje que manda el back (por ejemplo "Mesa no encontrada").
  if ((estado === 404 || estado === 409) && datos?.mensaje) info.mensaje = datos.mensaje;
  if (estado === 409 && ACCIONES_409[accionEnCurso]) info.accion = ACCIONES_409[accionEnCurso];

  return info;
};

// Texto completo para mostrar en una sola línea: "qué pasó. Qué hacer."
export const textoCompleto = (info) => [info.mensaje, info.accion].filter(Boolean).join(". ").replace(/\.\./g, ".");
