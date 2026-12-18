import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Encabezado from "../common/encabezado";
import { RUTAS } from "../../routes/rutas";
import { useAuth } from "../../context/AuthContext";

const SUAVE = [0.2, 0.8, 0.2, 1];

// Seña por persona. Dejar en null mientras la seña con Mercado Pago no esté activa en el front;
// cuando esté, poner el monto (por ejemplo 20000) y el paso 3 lo muestra.
const SENA_POR_PERSONA = null;

const formatoPesos = (monto) => `$${monto.toLocaleString("es-AR")}`;

const PASOS = [
  {
    icono: "fa-regular fa-calendar",
    titulo: "Elegí el día y cuántos son",
    texto: "De martes a sábado a la noche y los domingos al mediodía.",
  },
  {
    icono: "fa-solid fa-chair",
    titulo: "Elegí tu mesa",
    texto: "En el plano: salón, ventanal o patio. O dejá que la elijamos nosotros.",
  },
  {
    icono: "fa-regular fa-circle-check",
    titulo: "Confirmá tu reserva",
    texto: SENA_POR_PERSONA
      ? `Se confirma con una seña de ${formatoPesos(SENA_POR_PERSONA)} por persona con Mercado Pago.`
      : "Te llega la confirmación al instante y la ves en Mis reservas.",
  },
];

// Cómo reservar en tres pasos, con el recordatorio de que hace falta una cuenta.
const ComoReservar = () => {
  const { estaLogueado, usuario } = useAuth();

  return (
    // Fondo verde: el salvia de la paleta sobre el ónix.
    <section
      id="como-reservar"
      className="tema-oscuro scroll-mt-19 bg-linear-to-br from-salvia/60 via-salvia/25 to-transparent px-4 py-19 lg:py-26"
    >
      <div className="mx-auto max-w-6xl">
        <Encabezado etiqueta="Reservas" titulo="Reservá en" destacado="tres pasos." />

        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {PASOS.map((paso, i) => (
            <motion.li
              key={paso.titulo}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: SUAVE }}
              className="relative border border-salvia/50 bg-onix/45 px-6 pt-7 pb-6 backdrop-blur-sm"
            >
              <span aria-hidden="true" className="font-display text-6xl leading-none text-oro-claro/45">
                {i + 1}
              </span>
              <i className={`${paso.icono} absolute top-7 right-6 text-xl text-oro`} aria-hidden="true"></i>
              <h3 className="mt-3 font-display text-2xl">
                <span className="sr-only">Paso {i + 1}: </span>
                {paso.titulo}
              </h3>
              <p className="mt-1 text-[15px] text-suave">{paso.texto}</p>
            </motion.li>
          ))}
        </ol>

        {/* Recordatorio de cuenta: para reservar hay que iniciar sesión */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: SUAVE }}
          className="mt-8 flex flex-wrap items-center justify-between gap-5 border border-oro/50 bg-onix/55 px-6 py-5"
        >
          {estaLogueado ? (
            <>
              <p className="flex items-center gap-3">
                <i className="fa-regular fa-circle-user text-2xl text-oro" aria-hidden="true"></i>
                <span>
                  <strong className="font-display text-xl">Hola, {usuario?.nombre?.split(" ")[0]}.</strong>{" "}
                  <span className="text-suave">Ya podés reservar tu mesa.</span>
                </span>
              </p>
              <Link to={RUTAS.RESERVAS} className="btn btn-solido">
                Reservar mesa
              </Link>
            </>
          ) : (
            <>
              <p className="flex items-center gap-3">
                <i className="fa-solid fa-user-plus text-2xl text-oro" aria-hidden="true"></i>
                <span>
                  <strong className="font-display text-xl">Para reservar necesitás una cuenta.</strong>{" "}
                  <span className="text-suave">Es gratis y la creás en un minuto.</span>
                </span>
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to={RUTAS.REGISTRO} className="btn btn-solido">
                  Crear cuenta
                </Link>
                <Link to={RUTAS.LOGIN} state={{ desde: RUTAS.RESERVAS }} className="btn">
                  Ya tengo cuenta
                </Link>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default ComoReservar;
