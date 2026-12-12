import { Navigate, Outlet, useLocation } from "react-router-dom";
import { RUTAS } from "../../routes/rutas";
import { useAuth } from "../../context/AuthContext";

// Protege el panel de administración:
// - sin sesión → al login (guarda en "desde" la página que quería abrir)
// - con sesión pero sin rol administrador → al inicio con el aviso "No tenés permisos para acceder"
//   (aunque escriba la URL a mano, el contenido no se dibuja)
const RutaAdmin = () => {
  const { estaLogueado, esAdmin, sesionVencida } = useAuth();
  const ubicacion = useLocation();

  if (!estaLogueado) {
    // Si la sesión venció, se agrega ?sesion=expirada para que el login muestre el aviso.
    const destino = sesionVencida ? `${RUTAS.LOGIN}?sesion=expirada` : RUTAS.LOGIN;
    return <Navigate to={destino} replace state={{ desde: ubicacion.pathname }} />;
  }

  if (!esAdmin) {
    return <Navigate to={RUTAS.INICIO} replace state={{ aviso: "No tenés permisos para acceder" }} />;
  }

  return <Outlet />;
};

export default RutaAdmin;
