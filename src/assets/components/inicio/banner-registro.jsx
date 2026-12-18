import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { RUTAS } from "../../routes/rutas";
import { useAuth } from "../../context/AuthContext";
import Emblema from "./emblema";

// Banner final, antes del footer: invita a crear la cuenta para poder reservar.
// Con la sesión iniciada, invita directamente a reservar.
const BannerRegistro = () => {
  const { estaLogueado, usuario } = useAuth();
  const nombre = usuario?.nombre?.split(" ")[0];

  return (
    <section
      aria-labelledby="banner-registro-titulo"
      className="tema-oscuro relative overflow-hidden bg-linear-to-r from-salvia/55 via-salvia/20 to-transparent px-4 py-16 lg:py-20"
    >
      {/* Emblema decorativo de fondo */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-16 -right-20 w-80 opacity-20 lg:w-105">
        <Emblema />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        className="relative mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8"
      >
        <div>
          <p className="flex items-center gap-3.5 text-xs tracking-[0.38em] text-oro-claro uppercase before:h-px before:w-10 before:bg-oro-claro">
            {estaLogueado ? "Tu próxima visita" : "¿Primera vez en Ónix?"}
          </p>
          <h2 id="banner-registro-titulo" className="mt-4 text-[clamp(32px,4.4vw,54px)] leading-tight">
            {estaLogueado ? (
              <>
                {nombre ? `${nombre}, elegí` : "Elegí"} <em className="text-oro-claro">tu próxima mesa.</em>
              </>
            ) : (
              <>
                Creá tu cuenta y <em className="text-oro-claro">reservá tu mesa.</em>
              </>
            )}
          </h2>
          {!estaLogueado && <p className="mt-3 text-suave">Es gratis, lleva un minuto y después reservás en tres pasos.</p>}
        </div>

        <div className="flex flex-wrap gap-3">
          {estaLogueado ? (
            <>
              <Link to={RUTAS.RESERVAS} className="btn btn-solido">
                Reservar mesa
              </Link>
              <Link to={RUTAS.MIS_RESERVAS} className="btn">
                Mis reservas
              </Link>
            </>
          ) : (
            <>
              <Link to={RUTAS.REGISTRO} className="btn btn-solido">
                Registrarme para reservar
              </Link>
              <Link to={RUTAS.LOGIN} state={{ desde: RUTAS.RESERVAS }} className="btn">
                Ya tengo cuenta
              </Link>
            </>
          )}
        </div>
      </motion.div>
    </section>
  );
};

export default BannerRegistro;
