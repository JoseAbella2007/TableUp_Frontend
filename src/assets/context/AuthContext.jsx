import { createContext, useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { RUTAS } from "../routes/rutas";
import "../service/api";
import { ROLES, obtenerToken, obtenerUsuario, guardarSesion, borrarSesion, tiempoRestante } from "../service/sesion";

const AuthContext = createContext(null);

const sesionInicial = () => {
  const token = obtenerToken();
  const usuario = obtenerUsuario();
  if (!token || !usuario || tiempoRestante(token) === 0) {
    borrarSesion();
    return { token: null, usuario: null };
  }
  return { token, usuario };
};

export const AuthProvider = ({ children }) => {
  const [sesion, setSesion] = useState(sesionInicial);

  const [sesionVencida, setSesionVencida] = useState(false);
  const navigate = useNavigate();
  const ubicacion = useLocation();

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

export const useAuth = () => {
  const contexto = useContext(AuthContext);
  if (!contexto) throw new Error("useAuth tiene que usarse dentro de <AuthProvider>");
  return contexto;
};
