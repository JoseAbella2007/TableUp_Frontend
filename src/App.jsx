import { Routes, Route } from "react-router-dom";
import { RUTAS } from "./assets/routes/rutas";
import Layout from "./assets/components/layout";
import RutaPrivada from "./assets/components/rutas/ruta-privada";
import RutaAdmin from "./assets/components/rutas/ruta-admin";
import Home from "./assets/pages/home";
import Proximamente from "./assets/pages/proximamente";
import QuienesSomos from "./assets/pages/quienes-somos";
import Contacto from "./assets/pages/contacto";
import MisReservas from "./assets/pages/MisReservas";
import AdminInicio from "./assets/pages/admin-inicio";
import AdminMesas from "./assets/pages/admin-mesas";
import AdminResenas from "./assets/pages/admin-resenas";
import Galeria from "./assets/pages/galeria";
import NoEncontrada from "./assets/pages/no-encontrada";
import Login from "./assets/pages/Login";
import Registro from "./assets/pages/Registro";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Públicas */}
        <Route path={RUTAS.INICIO} element={<Home />} />
        <Route path={RUTAS.GALERIA} element={<Galeria />} />
        <Route path={RUTAS.NOSOTROS} element={<QuienesSomos />} />
        <Route path={RUTAS.CONTACTO} element={<Contacto />} />
        {/* Provisorias hasta que estén el login y el registro (#5) */}
        <Route path={RUTAS.LOGIN} element={<Login />} />
        <Route path={RUTAS.REGISTRO} element={<Registro />} />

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
          <Route path={RUTAS.ADMIN_RESENAS} element={<AdminResenas />} />
        </Route>

        {/* Cualquier otra dirección: página 404 (con navbar y footer) */}
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  );
}

export default App;
