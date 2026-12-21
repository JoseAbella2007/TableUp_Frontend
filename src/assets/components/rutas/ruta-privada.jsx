import { Navigate, Outlet, useLocation } from "react-router-dom";
import { RUTAS } from "../../routes/rutas";
import { useAuth } from "../../context/AuthContext";

const RutaPrivada = () => {
  const { estaLogueado, sesionVencida } = useAuth();
  const ubicacion = useLocation();

  if (!estaLogueado) {
    const destino = sesionVencida ? `${RUTAS.LOGIN}?sesion=expirada` : RUTAS.LOGIN;
    return <Navigate to={destino} replace state={{ desde: ubicacion.pathname }} />;
  }

  return <Outlet />;
};

export default RutaPrivada;
