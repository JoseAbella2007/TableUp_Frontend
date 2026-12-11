import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { RUTAS } from "../routes/rutas";

const SUAVE = [0.2, 0.8, 0.2, 1];

// Página 404: se muestra para cualquier dirección que no existe (ruta comodín "*" en App.jsx).
// Queda dentro del Layout, así que mantiene la navbar y el footer.
const NoEncontrada = () => {
  const sinMovimiento = useReducedMotion();
  const { pathname } = useLocation();

  const numero = (demora) => ({
    initial: { opacity: 0, y: sinMovimiento ? 0 : 60 },
    animate: { opacity: 1, y: 0 },
    transition: { type: "spring", stiffness: 120, damping: 14, delay: demora },
  });

  return (
    <section className="tema-oscuro relative isolate flex min-h-[75vh] items-center overflow-hidden px-4 py-20">
      {/* Brillos de color en el fondo */}
      <motion.span
        aria-hidden="true"
        className="absolute -top-24 -left-24 -z-10 size-[420px] rounded-full bg-vino/40 blur-3xl"
        animate={sinMovimiento ? undefined : { x: [0, 50, 0], y: [0, 30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        aria-hidden="true"
        className="absolute -right-20 -bottom-24 -z-10 size-[380px] rounded-full bg-oro/25 blur-3xl"
        animate={sinMovimiento ? undefined : { x: [0, -40, 0], y: [0, -30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="mx-auto grid w-full max-w-5xl items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        {/* 4 · plato · 4 */}
        <div aria-hidden="true" className="flex items-center justify-center gap-2 font-display text-[clamp(110px,18vw,200px)] leading-none text-oro-claro sm:gap-4">
          <motion.span {...numero(0)}>4</motion.span>
          <motion.span
            {...numero(0.12)}
            className="relative grid size-[0.78em] place-items-center rounded-full border-[0.05em] border-oro-claro"
          >
            <span className="absolute inset-[16%] rounded-full border border-oro/50" />
            <motion.i
              className="fa-solid fa-utensils text-[0.26em] text-oro"
              animate={sinMovimiento ? undefined : { rotate: [0, -12, 12, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.5 }}
            />
          </motion.span>
          <motion.span {...numero(0.24)}>4</motion.span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: SUAVE }}
        >
          <p className="flex items-center gap-3.5 text-xs tracking-[0.38em] text-oro uppercase before:h-px before:w-10 before:bg-oro">
            Error 404
          </p>
          <h1 className="mt-4 text-[clamp(36px,5vw,60px)] leading-tight">
            Esta página
            <br />
            <em className="text-oro-claro">no está en el menú.</em>
          </h1>
          <p className="mt-5 max-w-[46ch] text-[17px] text-suave">
            La dirección <code className="rounded bg-onix-claro px-1.5 py-0.5 text-sm break-all text-arena">{pathname}</code>{" "}
            no existe o cambió. Revisá que esté bien escrita o volvé al inicio para seguir navegando.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={RUTAS.INICIO} className="btn btn-solido">
              <i className="fa-solid fa-house" aria-hidden="true"></i> Volver al inicio
            </Link>
            <Link to={RUTAS.RESERVAS} className="btn">
              Reservar mesa
            </Link>
            <Link to={RUTAS.CONTACTO} className="btn">
              Contacto
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default NoEncontrada;
