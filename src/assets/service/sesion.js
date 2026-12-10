// Sesión del usuario guardada en localStorage (se mantiene al recargar o cerrar el navegador).
// Contrato con el login: al iniciar sesión se guardan
//   "token"   → el JWT que devuelve POST /api/autenticacion/login
//   "usuario" → JSON con { id, nombre, rol } que devuelve el mismo endpoint
// Desde React, usar el contexto (useAuth); estas funciones las usa api.js, que está fuera de React.
const CLAVE_TOKEN = "token";
const CLAVE_USUARIO = "usuario";

export const ROLES = {
  ADMIN: "administrador",
  USUARIO: "usuario",
};

export const obtenerToken = () => localStorage.getItem(CLAVE_TOKEN);

export const obtenerUsuario = () => {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_USUARIO));
  } catch {
    return null;
  }
};

export const guardarSesion = (token, usuario) => {
  localStorage.setItem(CLAVE_TOKEN, token);
  localStorage.setItem(CLAVE_USUARIO, JSON.stringify(usuario));
};

export const borrarSesion = () => {
  localStorage.removeItem(CLAVE_TOKEN);
  localStorage.removeItem(CLAVE_USUARIO);
};

// Lee la fecha de vencimiento (exp) que viene adentro del JWT.
// Devuelve los milisegundos que le quedan, o 0 si ya venció o el token no es válido.
export const tiempoRestante = (token) => {
  try {
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const { exp } = JSON.parse(atob(base64));
    return exp ? Math.max(exp * 1000 - Date.now(), 0) : Infinity;
  } catch {
    return 0;
  }
};
