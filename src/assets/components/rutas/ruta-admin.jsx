import { Navigate, Outlet, useLocation } from "react-router-dom";
import { RUTAS } from "../../routes/rutas";
import { useAuth } from "../../context/AuthContext";

const RutaAdmin = () => {
  const { estaLogueado, esAdmin, sesionVencida } = useAuth();
  const ubicacion = useLocation();

  if (!estaLogueado) {
    const destino = sesionVencida ? `${RUTAS.LOGIN}?sesion=expirada` : RUTAS.LOGIN;
    return <Navigate to={destino} replace state={{ desde: ubicacion.pathname }} />;
  }

  if (!esAdmin) {
    return <Navigate to={RUTAS.INICIO} replace state={{ aviso: "No tenés permisos para acceder" }} />;
  }

  return <Outlet />;
};

export default RutaAdmin;
