// Sesión del usuario guardada en sessionStorage (se borra al cerrar la pestaña).
// Contrato con el login: al iniciar sesión se guardan
//   "token"   → el JWT que devuelve POST /api/autenticacion/login
//   "usuario" → JSON con { id, nombre, rol } que devuelve el mismo endpoint
const CLAVE_TOKEN = "token";
const CLAVE_USUARIO = "usuario";

export const ROLES = {
  ADMIN: "administrador",
  USUARIO: "usuario",
};

export const obtenerToken = () => sessionStorage.getItem(CLAVE_TOKEN);

export const obtenerUsuario = () => {
  try {
    return JSON.parse(sessionStorage.getItem(CLAVE_USUARIO));
  } catch {
    return null;
  }
};

export const guardarSesion = (token, usuario) => {
  sessionStorage.setItem(CLAVE_TOKEN, token);
  sessionStorage.setItem(CLAVE_USUARIO, JSON.stringify(usuario));
};

export const cerrarSesion = () => {
  sessionStorage.removeItem(CLAVE_TOKEN);
  sessionStorage.removeItem(CLAVE_USUARIO);
};

export const esAdmin = () => obtenerUsuario()?.rol === ROLES.ADMIN;
