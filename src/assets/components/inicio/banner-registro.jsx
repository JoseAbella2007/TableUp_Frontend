import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { RUTAS } from "../../routes/rutas";
import { useAuth } from "../../context/AuthContext";
import { FOTOS_GALERIA } from "../../data/galeria";
import { urlImagen, srcSetImagen } from "../../data/medios";

// Foto de fondo: el cordero de la galería, oscurecido con un velo.
const FOTO = FOTOS_GALERIA.find((foto) => foto.titulo === "Cordero de la quebrada");

// Botones más chicos que los del resto del sitio.
const BOTON_CHICO = "px-6 py-2.5 text-[11px]";

// Banner final, antes del footer: invita a crear la cuenta para poder reservar.
// Con la sesión iniciada, invita directamente a reservar.
const BannerRegistro = () => {
  const { estaLogueado, usuario } = useAuth();
  const nombre = usuario?.nombre?.split(" ")[0];

  return (
    <section
      aria-labelledby="banner-registro-titulo"
      className="tema-oscuro relative isolate overflow-hidden border-t border-oro/45 px-4 py-24 lg:py-28"
    >
      {/* Foto de fondo con velo oscuro para que se lea el texto */}
      {FOTO && (
        <img
          src={urlImagen(FOTO.id)}
          srcSet={srcSetImagen(FOTO.id)}
          sizes="100vw"
          alt=""
          loading="lazy"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-onix/90 via-onix/70 to-onix/90"
      />

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="mx-auto max-w-3xl text-center"
      >
        <span aria-hidden="true" className="mx-auto block size-2.5 rotate-45 bg-oro" />
        <p className="mt-5 text-[11px] tracking-[0.38em] text-oro-claro uppercase">
          {estaLogueado ? "Tu próxima visita" : "¿Primera vez en Ónix?"}
        </p>
        <h2 id="banner-registro-titulo" className="mt-4 text-[clamp(24px,2.6vw,34px)] leading-tight">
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
        {!estaLogueado && <p className="mt-3 text-sm text-suave">Es gratis y lleva un minuto.</p>}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {estaLogueado ? (
            <>
              <Link to={RUTAS.RESERVAS} className={`btn btn-solido ${BOTON_CHICO}`}>
                Reservar mesa
              </Link>
              <Link to={RUTAS.MIS_RESERVAS} className={`btn ${BOTON_CHICO}`}>
                Mis reservas
              </Link>
            </>
          ) : (
            <>
              <Link to={RUTAS.REGISTRO} className={`btn btn-solido ${BOTON_CHICO}`}>
                Crear cuenta
              </Link>
              <Link to={RUTAS.LOGIN} state={{ desde: RUTAS.RESERVAS }} className={`btn ${BOTON_CHICO}`}>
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
