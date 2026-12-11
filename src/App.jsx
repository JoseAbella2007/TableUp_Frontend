import { Routes, Route } from "react-router-dom";
import { RUTAS } from "./assets/routes/rutas";
import Layout from "./assets/components/layout";
import RutaPrivada from "./assets/components/rutas/ruta-privada";
import RutaAdmin from "./assets/components/rutas/ruta-admin";
import Home from "./assets/pages/home";
import Proximamente from "./assets/pages/proximamente";
import QuienesSomos from "./assets/pages/quienes-somos";
import Contacto from "./assets/pages/contacto";
import MisReservas from "./pages/MisReservas";
import AdminInicio from "./assets/pages/admin-inicio";
import AdminMesas from "./assets/pages/admin-mesas";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Públicas */}
        <Route path={RUTAS.INICIO} element={<Home />} />
        <Route path={RUTAS.GALERIA} element={<Proximamente titulo="Galería" />} />
        <Route path={RUTAS.NOSOTROS} element={<QuienesSomos />} />
        <Route path={RUTAS.CONTACTO} element={<Contacto />} />
        {/* Provisorias hasta que estén el login y el registro (#5) */}
        <Route path={RUTAS.LOGIN} element={<Proximamente titulo="Iniciar sesión" />} />
        <Route path={RUTAS.REGISTRO} element={<Proximamente titulo="Registrarse" />} />

        {/* Solo con sesión iniciada */}
        <Route element={<RutaPrivada />}>
          <Route path={RUTAS.RESERVAS} element={<Proximamente titulo="Reservas" />} />
          <Route path={RUTAS.MIS_RESERVAS} element={<MisReservas />} />
        </Route>

        {/* Solo administradores */}
        <Route element={<RutaAdmin />}>
          <Route path={RUTAS.ADMIN} element={<AdminInicio />} />
          <Route path={RUTAS.ADMIN_USUARIOS} element={<Proximamente titulo="Gestión de usuarios" />} />
          <Route path={RUTAS.ADMIN_RESERVAS} element={<Proximamente titulo="Gestión de reservas" />} />
          <Route path={RUTAS.ADMIN_MESAS} element={<AdminMesas />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
