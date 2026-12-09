import { Outlet } from "react-router-dom";
import Navbar from "./common/navbar";
import Footer from "./common/footer";
import ScrollArriba from "./common/scroll-arriba";

// Estructura común de las páginas públicas: navbar arriba, contenido en el medio y footer abajo.
// <Outlet /> es el lugar donde React Router dibuja la página de la ruta actual.
const Layout = () => {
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
