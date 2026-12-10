import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { RUTAS } from "../../routes/rutas";
import Logo from "./logo";

const LINKS = [
  { to: RUTAS.INICIO, texto: "Inicio" },
  { to: RUTAS.RESERVAS, texto: "Reservas" },
  { to: RUTAS.GALERIA, texto: "Galería" },
  { to: RUTAS.NOSOTROS, texto: "Quiénes somos" },
  { to: RUTAS.CONTACTO, texto: "Contacto" },
];

// NavLink nos dice si el link es la página actual (isActive) para subrayarlo.
const estiloLink = ({ isActive }) =>
  [
    "relative py-1.5 uppercase tracking-[0.18em] transition-colors duration-300",
    "after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-oro",
    "after:origin-left after:transition-transform after:duration-500",
    isActive
      ? "text-tinta after:scale-x-100"
      : "text-suave hover:text-tinta after:scale-x-0 hover:after:scale-x-100",
  ].join(" ");

const Navbar = () => {
  const [abierto, setAbierto] = useState(false);
  const cerrarMenu = () => setAbierto(false);

  return (
    <header className="tema-oscuro sticky top-0 z-50 border-b border-oro/30 bg-onix/90 backdrop-blur-md">
      <nav
        className="mx-auto flex h-19 max-w-6xl items-center justify-between gap-5 px-4"
        aria-label="Principal"
      >
        <Link
          to={RUTAS.INICIO}
          onClick={cerrarMenu}
          className="group flex items-center gap-3.5"
          aria-label="Ónix, ir al inicio"
        >
          <Logo className="h-8.5 w-8.5 transition-transform duration-700 group-hover:rotate-180" />
          <span className="font-display text-xl font-medium tracking-[0.42em] sm:text-2xl">ÓNIX</span>
        </Link>

        {/* En celular el menú es un panel a pantalla completa; desde lg es una fila. */}
        <ul
          id="menu-principal"
          className={`${abierto ? "flex" : "hidden"} absolute inset-x-0 top-full h-[calc(100dvh-76px)] flex-col items-center justify-center gap-7 bg-fondo text-lg lg:static lg:flex lg:h-auto lg:flex-row lg:gap-8 lg:bg-transparent lg:text-[13px]`}
        >
          {LINKS.map((link) => (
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

        <Link to={RUTAS.RESERVAS} className="btn hidden lg:inline-flex">
          Reservar
        </Link>

        <button
          type="button"
          onClick={() => setAbierto(!abierto)}
          className="grid h-11 w-11 place-items-center border border-oro/30 text-oro-oscuro lg:hidden"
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
