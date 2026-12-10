import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { RUTAS } from "../../routes/rutas";
import { useAuth } from "../../context/AuthContext";
import Logo from "./logo";

// Links que ve cada tipo de persona.
const LINKS_PUBLICOS = [
  { to: RUTAS.INICIO, texto: "Inicio" },
  { to: RUTAS.NOSOTROS, texto: "Quiénes somos" },
  { to: RUTAS.GALERIA, texto: "Galería" },
  { to: RUTAS.CONTACTO, texto: "Contacto" },
];
const LINKS_USUARIO = [
  { to: RUTAS.RESERVAS, texto: "Reservas" },
  { to: RUTAS.MIS_RESERVAS, texto: "Mis reservas" },
];
const LINKS_ADMIN = [{ to: RUTAS.ADMIN, texto: "Panel admin" }];

// NavLink nos dice si el link es la página actual (isActive) para resaltarlo.
const estiloLink = ({ isActive }) =>
  [
    "relative whitespace-nowrap py-1.5 uppercase tracking-[0.14em] transition-colors duration-300 xl:tracking-[0.12em]",
    "after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-oro",
    "after:origin-left after:transition-transform after:duration-500",
    isActive
      ? "text-tinta after:scale-x-100"
      : "text-suave hover:text-tinta after:scale-x-0 hover:after:scale-x-100",
  ].join(" ");

const Navbar = () => {
  const [abierto, setAbierto] = useState(false);
  const { usuario, estaLogueado, esAdmin, cerrarSesion } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const saliendo = useRef(false);
  const cerrarMenu = () => setAbierto(false);

  const links = [
    ...LINKS_PUBLICOS,
    ...(estaLogueado ? LINKS_USUARIO : []),
    ...(esAdmin ? LINKS_ADMIN : []),
  ];

  // Cerrar sesión: primero se va al inicio y, recién cuando ya estamos ahí, se borra la sesión.
  // Si se borrara antes, la página privada en la que estaba la mandaría al login.
  const salir = () => {
    cerrarMenu();
    if (pathname === RUTAS.INICIO) return cerrarSesion();
    saliendo.current = true;
    navigate(RUTAS.INICIO, { replace: true });
  };

  useEffect(() => {
    if (saliendo.current && pathname === RUTAS.INICIO) {
      saliendo.current = false;
      cerrarSesion();
    }
  }, [pathname, cerrarSesion]);

  // Botones de la derecha: "Ingresar" y "Registrarse" sin sesión; nombre y "Cerrar sesión" con sesión.
  const acciones = estaLogueado ? (
    <>
      <span className="flex items-center gap-2 text-sm whitespace-nowrap text-suave">
        <i className="fa-regular fa-circle-user text-oro" aria-hidden="true"></i>
        {usuario?.nombre}
      </span>
      <button type="button" onClick={salir} className="btn px-4 py-2.5 whitespace-nowrap">
        Cerrar sesión
      </button>
    </>
  ) : (
    <>
      <Link to={RUTAS.LOGIN} onClick={cerrarMenu} className="btn px-4 py-2.5 whitespace-nowrap">
        Ingresar
      </Link>
      <Link to={RUTAS.REGISTRO} onClick={cerrarMenu} className="btn btn-solido px-4 py-2.5 whitespace-nowrap">
        Registrarse
      </Link>
    </>
  );

  return (
    <header className="tema-oscuro sticky top-0 z-50 border-b border-oro/30 bg-onix/90 backdrop-blur-md">
      <nav
        className="mx-auto flex h-19 max-w-7xl items-center justify-between gap-5 px-4"
        aria-label="Principal"
      >
        <Link
          to={RUTAS.INICIO}
          onClick={cerrarMenu}
          className="group flex shrink-0 items-center gap-3.5"
          aria-label="Ónix, ir al inicio"
        >
          <Logo className="h-8.5 w-8.5 transition-transform duration-700 group-hover:rotate-180" />
          <span className="font-display text-xl font-medium tracking-[0.42em] sm:text-2xl">ÓNIX</span>
        </Link>

        {/* En celular y tablet el menú es un panel a pantalla completa; desde xl es una fila. */}
        <div
          id="menu-principal"
          className={`${abierto ? "flex" : "hidden"} absolute inset-x-0 top-full h-[calc(100dvh-76px)] flex-col items-center justify-center gap-10 overflow-y-auto bg-fondo xl:static xl:flex xl:h-auto xl:flex-1 xl:flex-row xl:justify-between xl:gap-5 xl:overflow-visible xl:bg-transparent`}
        >
          <ul className="flex flex-col items-center gap-6 text-lg xl:mx-auto xl:flex-row xl:gap-5 xl:text-[12px]">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === RUTAS.INICIO}
                  onClick={cerrarMenu}
                  className={estiloLink}
                >
                  {link.texto}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex flex-col items-center gap-3 xl:flex-row">{acciones}</div>
        </div>

        <button
          type="button"
          onClick={() => setAbierto(!abierto)}
          className="grid h-11 w-11 place-items-center border border-oro/30 text-oro-oscuro xl:hidden"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={abierto}
          aria-controls="menu-principal"
        >
          <i className={`fa-solid ${abierto ? "fa-xmark" : "fa-bars"}`} aria-hidden="true"></i>
        </button>
      </nav>
    </header>
  );
};

export default Navbar;
