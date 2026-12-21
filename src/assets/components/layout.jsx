import { useEffect } from "react";
import { Outlet, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "./common/navbar";
import Footer from "./common/footer";
import ScrollArriba from "./common/scroll-arriba";
import Avisos from "./common/avisos";
import { avisoAdvertencia } from "../utils/alertas";
import { avisos } from "../utils/avisos";
import { MENSAJES } from "../utils/errores";

const Layout = () => {
  const { state, pathname } = useLocation();
  const navigate = useNavigate();
  const [parametros, setParametros] = useSearchParams();

  useEffect(() => {
    if (!state?.aviso) return;
    avisoAdvertencia(state.aviso);
    navigate(pathname, { replace: true, state: null });
  }, [state, pathname, navigate]);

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
