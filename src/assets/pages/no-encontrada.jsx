import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { RUTAS } from "../routes/rutas";

const SUAVE = [0.2, 0.8, 0.2, 1];

// Página 404: se muestra para cualquier dirección que no existe (ruta comodín "*" en App.jsx).
// Queda dentro del Layout, así que mantiene la navbar y el footer.
const NoEncontrada = () => {
  const sinMovimiento = useReducedMotion();
  const { pathname } = useLocation();

  return (
    <section className="relative isolate flex min-h-[75vh] items-center overflow-hidden px-4 py-20">
      {/* Brillos suaves de color en el fondo */}
      <motion.span
        aria-hidden="true"
        className="absolute -top-28 -left-24 -z-10 size-[420px] rounded-full bg-vino/10 blur-3xl"
        animate={sinMovimiento ? undefined : { x: [0, 50, 0], y: [0, 30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        aria-hidden="true"
        className="absolute -right-20 -bottom-24 -z-10 size-[380px] rounded-full bg-oro/20 blur-3xl"
        animate={sinMovimiento ? undefined : { x: [0, -40, 0], y: [0, -30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="mx-auto grid w-full max-w-5xl items-center gap-14 lg:grid-cols-2 lg:gap-16">
        {/* Cartel de mesa "MESA 404 · NO ENCONTRADA": cae sobre la mesa y queda flotando apenas */}
        <div aria-hidden="true" className="flex justify-center">
          <motion.div
            initial={sinMovimiento ? { opacity: 0 } : { opacity: 0, y: -80, rotate: 8 }}
            animate={{ opacity: 1, y: 0, rotate: -4 }}
            transition={{ type: "spring", stiffness: 90, damping: 12, delay: 0.1 }}
          >
            <motion.div
              animate={sinMovimiento ? undefined : { y: [0, -8, 0], rotate: [0, 1, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
              className="relative grid h-[200px] w-[290px] place-items-center border border-oro bg-marfil shadow-[0_30px_60px_-30px_rgba(15,20,18,0.55)] sm:h-[230px] sm:w-[330px]"
            >
              <span className="absolute inset-2.5 border border-oro/50" />
              <div className="text-center">
                <p className="font-display text-lg tracking-[0.4em] text-oro-oscuro sm:text-xl">MESA</p>
                <p className="font-display text-[92px] leading-[0.9] text-vino sm:text-[110px]">404</p>
                <p className="mt-2 text-[11px] tracking-[0.35em] text-suave sm:text-xs">NO ENCONTRADA</p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: SUAVE }}
        >
          <p className="flex items-center gap-3.5 text-xs tracking-[0.38em] text-oro-oscuro uppercase before:h-px before:w-10 before:bg-oro">
            Error 404
          </p>
          <h1 className="mt-4 text-[clamp(40px,5.5vw,62px)] leading-[1.05]">
            Esta mesa
            <br />
            <em className="text-vino">no existe.</em>
          </h1>
          <p className="mt-5 max-w-[46ch] text-[17px] text-suave">
            Buscamos la página{" "}
            <code className="bg-[#e4dccb] px-1.5 py-0.5 text-sm break-all text-tinta">{pathname}</code> en todo el
            salón y no la encontramos. Revisá que la dirección esté bien escrita o volvé al inicio.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to={RUTAS.INICIO}
              className="btn border-vino bg-vino text-arena hover:border-oro"
            >
              <i className="fa-solid fa-house" aria-hidden="true"></i> Volver al inicio
            </Link>
            <Link to={RUTAS.RESERVAS} className="btn">
              Reservar mesa
            </Link>
          </div>
          <p className="mt-5 text-sm text-suave">
            ¿Necesitás ayuda?{" "}
            <Link to={RUTAS.CONTACTO} className="text-oro-oscuro underline underline-offset-4 hover:text-vino">
              Escribinos
            </Link>
            .
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default NoEncontrada;
