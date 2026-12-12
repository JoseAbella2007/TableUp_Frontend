// Reglas del formulario de reseñas (las mismas que valida el back).
export const COMENTARIO_MIN = 10;
export const COMENTARIO_MAX = 500;

// Devuelve { campo: error } con los campos que tienen error (vacío si está todo bien).
export const validarResena = ({ estrellas, comentario }) => {
  const errores = {};
  if (!estrellas) errores.estrellas = "Elegí de 1 a 5 estrellas.";
  const largo = comentario.trim().length;
  if (!largo) errores.comentario = "Contanos tu experiencia.";
  else if (largo < COMENTARIO_MIN) errores.comentario = `El comentario debe tener al menos ${COMENTARIO_MIN} caracteres.`;
  else if (largo > COMENTARIO_MAX) errores.comentario = `El comentario admite hasta ${COMENTARIO_MAX} caracteres.`;
  return errores;
};
