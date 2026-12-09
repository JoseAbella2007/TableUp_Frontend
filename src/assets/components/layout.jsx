import { useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Navbar from "./common/navbar";
import Footer from "./common/footer";
import ScrollArriba from "./common/scroll-arriba";
import { avisoAdvertencia } from "../utils/alertas";

// Estructura común de las páginas públicas: navbar arriba, contenido en el medio y footer abajo.
// <Outlet /> es el lugar donde React Router dibuja la página de la ruta actual.
const Layout = () => {
  const { state, pathname } = useLocation();
  const navigate = useNavigate();

  // Si otra página mandó un aviso al redirigir (por ejemplo "No tenés permisos para acceder"),
  // se muestra y se borra del historial para que no vuelva a salir al recargar.
  useEffect(() => {
    if (!state?.aviso) return;
    avisoAdvertencia(state.aviso);
    navigate(pathname, { replace: true, state: null });
  }, [state, pathname, navigate]);

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollArriba />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
