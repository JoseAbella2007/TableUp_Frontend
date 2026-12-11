import { useEffect } from "react";
import { Outlet, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "./common/navbar";
import Footer from "./common/footer";
import ScrollArriba from "./common/scroll-arriba";
import Avisos from "./common/avisos";
import { avisoAdvertencia } from "../utils/alertas";
import { avisos } from "../utils/avisos";
import { MENSAJES } from "../utils/errores";

// Estructura común de las páginas públicas: navbar arriba, contenido en el medio y footer abajo.
// <Outlet /> es el lugar donde React Router dibuja la página de la ruta actual.
const Layout = () => {
  const { state, pathname } = useLocation();
  const navigate = useNavigate();
  const [parametros, setParametros] = useSearchParams();

  // Si otra página mandó un aviso al redirigir (por ejemplo "No tenés permisos para acceder"),
  // se muestra y se borra del historial para que no vuelva a salir al recargar.
  useEffect(() => {
    if (!state?.aviso) return;
    avisoAdvertencia(state.aviso);
    navigate(pathname, { replace: true, state: null });
  }, [state, pathname, navigate]);

  // Si se llegó al login porque venció el token (api.js o AuthContext agregan ?sesion=expirada),
  // se avisa y se saca el parámetro de la dirección.
  useEffect(() => {
    if (parametros.get("sesion") !== "expirada") return;
    avisos.error(MENSAJES[401].mensaje, MENSAJES[401].accion);
    parametros.delete("sesion");
    setParametros(parametros, { replace: true });
  }, [parametros, setParametros]);

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollArriba />
      <Avisos />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
