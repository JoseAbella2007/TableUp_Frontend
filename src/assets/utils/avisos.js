let suscriptores = [];
let proximoId = 1;

export const suscribirAvisos = (funcion) => {
  suscriptores.push(funcion);
  return () => {
    suscriptores = suscriptores.filter((f) => f !== funcion);
  };
};

export const avisar = ({ tipo = "info", titulo, mensaje = "", duracion }) => {
  const aviso = {
    id: proximoId++,
    tipo,
    titulo,
    mensaje,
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
