export const LIMITES = {
  nombre: { min: 2, max: 50 },
  correo: { max: 100 },
  mensaje: { min: 10, max: 500 },
};

export const PATRON_NOMBRE = "[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' \\-]+";
const FORMATO_NOMBRE = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]+$/;

export const PATRON_CORREO = "[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}";
const FORMATO_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const validarCampo = (campo, valor) => {
  const texto = valor.trim();

  if (campo === "nombre") {
    if (!texto) return "Ingresá tu nombre.";
    if (texto.length < LIMITES.nombre.min) return "El nombre debe tener al menos 2 caracteres.";
    if (texto.length > LIMITES.nombre.max) return "El nombre admite hasta 50 caracteres.";
    if (!FORMATO_NOMBRE.test(texto)) return "El nombre solo puede tener letras y espacios.";
  }

  if (campo === "correo") {
    if (!texto) return "Ingresá tu correo electrónico.";
    if (texto.length > LIMITES.correo.max) return "El correo admite hasta 100 caracteres.";
    if (!FORMATO_CORREO.test(texto)) return "El correo no es válido. Ejemplo: ana@correo.com";
  }

  if (campo === "mensaje") {
    if (!texto) return "Escribí tu mensaje.";
    if (texto.length < LIMITES.mensaje.min) return "El mensaje debe tener al menos 10 caracteres.";
    if (texto.length > LIMITES.mensaje.max) return "El mensaje admite hasta 500 caracteres.";
  }

  return "";
};

export const validarContacto = (datos) =>
  Object.fromEntries(
    Object.keys(datos)
      .map((campo) => [campo, validarCampo(campo, datos[campo])])
      .filter(([, error]) => error)
  );
