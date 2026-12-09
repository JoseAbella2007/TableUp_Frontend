import { Navigate, Outlet, useLocation } from "react-router-dom";
import { RUTAS } from "../../routes/rutas";
import { obtenerToken, esAdmin } from "../../service/sesion";
import SinPermisos from "./sin-permisos";

// Protege las rutas de administrador:
// - sin sesión → al login (guarda en "desde" adónde quería ir, para volver después)
// - con sesión pero sin rol administrador → mensaje "No tenés permisos"
const RutaAdmin = () => {
  const ubicacion = useLocation();

  if (!obtenerToken()) {
    return <Navigate to={RUTAS.LOGIN} replace state={{ desde: ubicacion.pathname }} />;
  }

  if (!esAdmin()) return <SinPermisos />;

  return <Outlet />;
};

export default RutaAdmin;
