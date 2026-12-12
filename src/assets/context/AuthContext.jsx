import { createContext, useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { RUTAS } from "../routes/rutas";
// Importar api.js acá activa sus interceptores (token y 401) desde que arranca la app.
import "../service/api";
import { ROLES, obtenerToken, obtenerUsuario, guardarSesion, borrarSesion, tiempoRestante } from "../service/sesion";

const AuthContext = createContext(null);

// Lee la sesión guardada. Si el token venció o no es válido, la descarta.
const sesionInicial = () => {
  const token = obtenerToken();
  const usuario = obtenerUsuario();
  if (!token || !usuario || tiempoRestante(token) === 0) {
    borrarSesion();
    return { token: null, usuario: null };
  }
  return { token, usuario };
};

// Estado global de la sesión: quién está logueado, con qué rol y su token.
export const AuthProvider = ({ children }) => {
  const [sesion, setSesion] = useState(sesionInicial);
  // true cuando la sesión se cerró porque venció el token (no porque la persona salió).
  // RutaPrivada y RutaAdmin lo usan para mandar al login con el aviso de sesión vencida.
  const [sesionVencida, setSesionVencida] = useState(false);
  const navigate = useNavigate();
  const ubicacion = useLocation();

  // Para usar desde la página de login con lo que devuelve POST /api/autenticacion/login:
  //   iniciarSesion(data.token, data.usuario)
  // Guarda la sesión y vuelve a la página que la persona quería abrir antes de que
  // RutaPrivada o RutaAdmin la mandaran al login (o al inicio si entró directo al login).
  const iniciarSesion = (token, usuario) => {
    guardarSesion(token, usuario);
    setSesion({ token, usuario });
    setSesionVencida(false);
    navigate(ubicacion.state?.desde ?? RUTAS.INICIO, { replace: true });
  };

  const cerrarSesion = () => {
    borrarSesion();
    setSesion({ token: null, usuario: null });
  };

  // Cuando el token llega a su vencimiento, se cierra la sesión y se manda al login.
  useEffect(() => {
    if (!sesion.token) return;
    const restante = tiempoRestante(sesion.token);
    if (restante === Infinity) return;
    const temporizador = setTimeout(() => {
      borrarSesion();
      setSesionVencida(true);
      setSesion({ token: null, usuario: null });
      navigate(`${RUTAS.LOGIN}?sesion=expirada`, { replace: true });
    }, Math.min(restante, 2 ** 31 - 1));
    return () => clearTimeout(temporizador);
  }, [sesion.token, navigate]);

  const valor = {
    token: sesion.token,
    usuario: sesion.usuario,
    estaLogueado: Boolean(sesion.token),
    sesionVencida,
    esAdmin: sesion.usuario?.rol === ROLES.ADMIN,
    iniciarSesion,
    cerrarSesion,
  };

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
};

// Hook para leer la sesión desde cualquier componente: const { usuario, esAdmin } = useAuth();
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const contexto = useContext(AuthContext);
  if (!contexto) throw new Error("useAuth tiene que usarse dentro de <AuthProvider>");
  return contexto;
};
