import { Routes, Route } from "react-router-dom";
import { RUTAS } from "./assets/routes/rutas";
import Layout from "./assets/components/layout";
import Home from "./assets/pages/home";
import Proximamente from "./assets/pages/proximamente";
import MisReservas from "./pages/MisReservas";
import RutaAdmin from "./assets/components/rutas/ruta-admin";
import AdminMesas from "./assets/pages/admin-mesas";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path={RUTAS.INICIO} element={<Home />} />
        <Route path={RUTAS.MIS_RESERVAS} element={<MisReservas />} />
        {/* Provisorias: cada una se reemplaza cuando se haga su tarjeta */}
        <Route path={RUTAS.RESERVAS} element={<Proximamente titulo="Reservas" />} />
        <Route path={RUTAS.GALERIA} element={<Proximamente titulo="Galería" />} />
        <Route path={RUTAS.NOSOTROS} element={<Proximamente titulo="Quiénes somos" />} />
        <Route path={RUTAS.CONTACTO} element={<Proximamente titulo="Contacto" />} />
        {/* Provisoria hasta que esté la página de login */}
        <Route path={RUTAS.LOGIN} element={<Proximamente titulo="Iniciar sesión" />} />

        {/* Solo administradores */}
        <Route element={<RutaAdmin />}>
          <Route path={RUTAS.ADMIN_MESAS} element={<AdminMesas />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
