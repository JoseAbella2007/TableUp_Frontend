import { Navigate, Outlet, useLocation } from "react-router-dom";
import { RUTAS } from "../../routes/rutas";
import { useAuth } from "../../context/AuthContext";

// Protege las páginas que necesitan sesión (Reservas, Mis reservas).
// Sin sesión → al login, guardando en "desde" la página que quería abrir
// para que el login la devuelva ahí después de ingresar.
const RutaPrivada = () => {
  const { estaLogueado, sesionVencida } = useAuth();
  const ubicacion = useLocation();

  if (!estaLogueado) {
    // Si la sesión venció, se agrega ?sesion=expirada para que el login muestre el aviso.
    const destino = sesionVencida ? `${RUTAS.LOGIN}?sesion=expirada` : RUTAS.LOGIN;
    return <Navigate to={destino} replace state={{ desde: ubicacion.pathname }} />;
  }

  return <Outlet />;
};

export default RutaPrivada;
