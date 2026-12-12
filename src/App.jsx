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
import Reservas from "./assets/pages/Reservas";
import AdminInicio from "./assets/pages/admin-inicio";
import AdminMesas from "./assets/pages/admin-mesas";
import Galeria from "./assets/pages/galeria";
import NoEncontrada from "./assets/pages/no-encontrada";
import Login from "./assets/pages/Login";
import Registro from "./assets/pages/Registro";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>

        {/* Rutas públicas */}
        <Route path={RUTAS.INICIO} element={<Home />} />
        <Route path={RUTAS.GALERIA} element={<Galeria />} />
        <Route path={RUTAS.NOSOTROS} element={<QuienesSomos />} />
        <Route path={RUTAS.CONTACTO} element={<Contacto />} />
        <Route path={RUTAS.LOGIN} element={<Login />} />
        <Route path={RUTAS.REGISTRO} element={<Registro />} />

        {/* Rutas para usuarios autenticados */}
        <Route element={<RutaPrivada />}>
          <Route
            path={RUTAS.RESERVAS}
            element={<Reservas />}
          />

          <Route
            path={RUTAS.MIS_RESERVAS}
            element={<MisReservas />}
          />
        </Route>

        {/* Rutas para administradores */}
        <Route element={<RutaAdmin />}>
          <Route
            path={RUTAS.ADMIN}
            element={<AdminInicio />}
          />

          <Route
            path={RUTAS.ADMIN_USUARIOS}
            element={
              <Proximamente titulo="Gestión de usuarios" />
            }
          />

          <Route
            path={RUTAS.ADMIN_RESERVAS}
            element={
              <Proximamente titulo="Gestión de reservas" />
            }
          />

          <Route
            path={RUTAS.ADMIN_MESAS}
            element={<AdminMesas />}
          />
        </Route>

        {/* Página no encontrada */}
        <Route path="*" element={<NoEncontrada />} />

      </Route>
    </Routes>
  );
}

export default App;