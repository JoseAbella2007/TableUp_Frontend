// Avisos (toasts) que se pueden lanzar desde cualquier parte, incluso fuera de React (por ejemplo api.js).
// El componente <Avisos /> del layout se suscribe y los muestra.
let suscriptores = [];
let proximoId = 1;

export const suscribirAvisos = (funcion) => {
  suscriptores.push(funcion);
  return () => {
    suscriptores = suscriptores.filter((f) => f !== funcion);
  };
};

// tipo: "exito" | "error" | "advertencia" | "info"
export const avisar = ({ tipo = "info", titulo, mensaje = "", duracion }) => {
  const aviso = {
    id: proximoId++,
    tipo,
    titulo,
    mensaje,
    // Los errores quedan más tiempo para que se puedan leer tranquilos.
    duracion: duracion ?? (tipo === "error" ? 7000 : 4500),
  };
  suscriptores.forEach((f) => f(aviso));
  return aviso.id;
};

export const avisos = {
  exito: (titulo, mensaje) => avisar({ tipo: "exito", titulo, mensaje }),
  error: (titulo, mensaje) => avisar({ tipo: "error", titulo, mensaje }),
  advertencia: (titulo, mensaje) => avisar({ tipo: "advertencia", titulo, mensaje }),
  info: (titulo, mensaje) => avisar({ tipo: "info", titulo, mensaje }),
};
