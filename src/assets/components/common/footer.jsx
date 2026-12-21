import { Link, useLocation } from "react-router-dom";
import { RUTAS } from "../../routes/rutas";
import { RESTAURANTE } from "../../data/restaurante";
import Logo from "./logo";

const LINKS = [
  { to: RUTAS.INICIO, texto: "Inicio" },
  { to: RUTAS.RESERVAS, texto: "Reservas" },
  { to: RUTAS.GALERIA, texto: "Galería" },
  { to: RUTAS.NOSOTROS, texto: "Quiénes somos" },
  { to: RUTAS.CONTACTO, texto: "Contacto" },
];

const Footer = () => {
  const { pathname } = useLocation();

  const irArriba = () => {
    if (pathname === RUTAS.INICIO) window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="tema-oscuro border-t border-oro/40 bg-vino px-4 pt-14 pb-8 [--color-oro:var(--color-oro-claro)] [--color-suave:#e2d3c4]">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Link
            to={RUTAS.INICIO}
            onClick={irArriba}
            className="inline-flex items-center gap-3"
            aria-label="Ónix, ir al inicio"
          >
            <Logo className="h-8 w-8" />
            <span className="font-display text-xl font-medium tracking-[0.42em]">ÓNIX</span>
          </Link>
          <p className="mt-3 max-w-[32ch] text-sm text-suave">
            Cocina de autor del norte argentino, al pie del cerro San Javier.
          </p>
        </div>

        <nav aria-label="Secciones del sitio">
          <h2 className="font-body text-[11px] tracking-[0.3em] text-oro uppercase">Secciones</h2>
          <ul className="mt-3 grid gap-1.5 text-sm">
            {LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  onClick={link.to === RUTAS.INICIO ? irArriba : undefined}
                  className="text-suave transition-colors hover:text-tinta"
                >
                  {link.texto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-body text-[11px] tracking-[0.3em] text-oro uppercase">Visitanos</h2>
          <address className="mt-3 grid gap-1.5 text-sm text-suave not-italic">
            <span>
              {RESTAURANTE.direccion}, {RESTAURANTE.ciudad}
            </span>
            <a href={`tel:${RESTAURANTE.telefono.replace(/[^\d+]/g, "")}`} className="hover:text-tinta">
              {RESTAURANTE.telefono}
            </a>
            <a href={`mailto:${RESTAURANTE.email}`} className="hover:text-tinta">
              {RESTAURANTE.email}
            </a>
          </address>
        </div>
      </div>

      <p className="mx-auto mt-12 max-w-6xl border-t border-oro/30 pt-6 text-center text-xs tracking-[0.2em] text-suave uppercase">
        © {new Date().getFullYear()} Ónix · TableUp · Hecho por José, Pilar y Nicolás
      </p>
    </footer>
  );
};

export default Footer;
