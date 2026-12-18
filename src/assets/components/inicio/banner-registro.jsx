import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { RUTAS } from "../../routes/rutas";
import { useAuth } from "../../context/AuthContext";

// Banner final, antes del footer: invita a crear la cuenta para poder reservar.
// Versión sobria: fondo claro, todo centrado y filetes dorados finos.
const BannerRegistro = () => {
  const { estaLogueado, usuario } = useAuth();
  const nombre = usuario?.nombre?.split(" ")[0];

  return (
    <section aria-labelledby="banner-registro-titulo" className="px-4 py-19 lg:py-24">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="mx-auto max-w-3xl border-y border-oro/40 py-12 text-center"
      >
        <span aria-hidden="true" className="mx-auto block size-2.5 rotate-45 bg-oro" />
        <p className="mt-5 text-xs tracking-[0.38em] text-oro-oscuro uppercase">
          {estaLogueado ? "Tu próxima visita" : "¿Primera vez en Ónix?"}
        </p>
        <h2 id="banner-registro-titulo" className="mt-4 text-[clamp(30px,4vw,48px)] leading-tight">
            {estaLogueado ? (
              <>
                {nombre ? `${nombre}, elegí` : "Elegí"} <em className="text-oro-oscuro">tu próxima mesa.</em>
              </>
            ) : (
              <>
                Creá tu cuenta y <em className="text-oro-oscuro">reservá tu mesa.</em>
              </>
            )}
        </h2>
        {!estaLogueado && <p className="mt-3 text-suave">Es gratis y lleva un minuto.</p>}
        <div className="mt-8">
        <div className="flex flex-wrap gap-3 justify-center">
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
                Crear cuenta
              </Link>
              <Link to={RUTAS.LOGIN} state={{ desde: RUTAS.RESERVAS }} className="btn">
                Ya tengo cuenta
              </Link>
            </>
          )}
        </div>
        </div>
      </motion.div>
    </section>
  );
};

export default BannerRegistro;
