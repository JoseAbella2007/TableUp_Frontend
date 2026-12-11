import { motion, useReducedMotion } from "framer-motion";
import Encabezado from "../components/common/encabezado";
import Manchas from "../components/common/manchas";
import FormularioContacto from "../components/contacto/formulario-contacto";
import { RESTAURANTE, REDES, TELEFONO_LINK, MAPA_EMBED, MAPA_LINK, diaDeHoy } from "../data/restaurante";

const SUAVE = [0.2, 0.8, 0.2, 1];

// Los bloques de datos entran de a uno, desde la izquierda.
const grupo = { oculto: {}, visible: { transition: { staggerChildren: 0.14 } } };
const bloque = {
  oculto: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: SUAVE } },
};

// Ícono dentro de un círculo de color que se mueve un poco al pasar el mouse por el bloque.
const Icono = ({ icono, color }) => (
  <span
    aria-hidden="true"
    className={`grid size-10 shrink-0 place-items-center rounded-full transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110 ${color}`}
  >
    <i className={icono}></i>
  </span>
);

const Titulo = ({ children }) => (
  <h2 className="font-body text-[11px] tracking-[0.3em] text-oro uppercase">{children}</h2>
);

const Contacto = () => {
  const sinMovimiento = useReducedMotion();
  const hoy = diaDeHoy();

  return (
    <section className="relative isolate overflow-hidden px-4 py-16 lg:py-24">
      <Manchas />
      <div className="mx-auto max-w-6xl">
        <Encabezado
          principal
          etiqueta="Contacto"
          titulo="Contacto"
          destacado="hablemos."
          bajada="¿Una consulta, un evento o una celebración especial? Escribinos o llamanos y te respondemos a la brevedad."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* Datos de contacto */}
          <motion.div
            variants={grupo}
            initial="oculto"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid content-start gap-4"
          >
            <motion.div variants={bloque} className="group flex gap-4 border border-oro/25 bg-card/70 p-5 backdrop-blur-sm">
              <Icono icono="fa-solid fa-location-dot" color="bg-vino text-arena" />
              <div>
                <Titulo>Dirección</Titulo>
                <address className="mt-1 font-display text-2xl leading-tight not-italic">
                  {RESTAURANTE.direccion}
                  <br />
                  {RESTAURANTE.ciudad}
                </address>
                <p className="mt-1 text-sm text-suave italic">{RESTAURANTE.referencia}</p>
                <a
                  href={MAPA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 text-sm tracking-[0.12em] text-oro-oscuro uppercase underline-offset-4 hover:underline"
                >
                  Cómo llegar
                  <i className="fa-solid fa-arrow-right transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true"></i>
                </a>
              </div>
            </motion.div>

            <motion.div variants={bloque} className="group flex gap-4 border border-oro/25 bg-card/70 p-5 backdrop-blur-sm">
              <Icono icono="fa-regular fa-clock" color="bg-oro text-sobre-oro" />
              <div className="flex-1">
                <Titulo>Días y horarios</Titulo>
                <dl className="mt-2 grid gap-1">
                  {RESTAURANTE.horarios.map((h) => {
                    const esHoy = h.semana?.includes(hoy);
                    return (
                      <div
                        key={h.dias}
                        className={`-mx-2 flex flex-wrap items-center justify-between gap-x-4 px-2 py-0.5 font-display text-xl ${
                          esHoy ? "bg-salvia/15" : ""
                        }`}
                      >
                        <dt className="flex items-center gap-2">
                          {h.dias}
                          {esHoy && (
                            <span className="rounded-full bg-salvia px-2 py-0.5 font-body text-[10px] tracking-[0.2em] text-white uppercase">
                              Hoy
                            </span>
                          )}
                        </dt>
                        <dd className={h.horas === "Cerrado" ? "text-suave italic" : "text-oro-oscuro"}>{h.horas}</dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
            </motion.div>

            <motion.div variants={bloque} className="group flex gap-4 border border-oro/25 bg-card/70 p-5 backdrop-blur-sm">
              <Icono icono="fa-solid fa-phone" color="bg-salvia text-white" />
              <div className="min-w-0">
                <Titulo>Teléfono y correo</Titulo>
                <ul className="mt-2 grid gap-1.5">
                  <li>
                    <a href={TELEFONO_LINK} className="text-lg transition-colors hover:text-oro-oscuro">
                      {RESTAURANTE.telefono}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${RESTAURANTE.email}`}
                      className="text-lg break-all transition-colors hover:text-oro-oscuro"
                    >
                      {RESTAURANTE.email}
                    </a>
                  </li>
                </ul>
              </div>
            </motion.div>

            <motion.div variants={bloque} className="flex flex-wrap items-center justify-between gap-4 border border-oro/25 bg-card/70 p-5 backdrop-blur-sm">
              <Titulo>Seguinos</Titulo>
              <ul className="flex gap-3">
                {REDES.map((red, i) => (
                  <motion.li
                    key={red.nombre}
                    initial={{ opacity: 0, scale: 0.4 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 280, damping: 16, delay: 0.6 + i * 0.1 }}
                  >
                    <motion.a
                      href={red.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${red.nombre} de ${RESTAURANTE.nombre} (se abre en otra pestaña)`}
                      whileHover={sinMovimiento ? undefined : { y: -4, scale: 1.08 }}
                      whileTap={{ scale: 0.95 }}
                      className={`grid size-12 place-items-center rounded-full border border-oro/50 text-lg text-oro-oscuro transition-colors duration-300 ${red.hover}`}
                    >
                      <i className={red.icono} aria-hidden="true"></i>
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          {/* Formulario */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1, delay: 0.2, ease: SUAVE }}
          >
            <FormularioContacto />
          </motion.div>
        </div>

        {/* Mapa */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.1, ease: SUAVE }}
          className="relative mt-14 aspect-4/3 overflow-hidden border border-oro/40 bg-card shadow-[0_30px_60px_-30px_rgba(15,20,18,0.55)] sm:aspect-video lg:aspect-[21/8]"
        >
          <span aria-hidden="true" className="absolute inset-x-0 top-0 z-10 h-1.5 bg-linear-to-r from-vino via-oro to-salvia" />
          <iframe
            title={`Mapa: ${RESTAURANTE.direccion}, ${RESTAURANTE.ciudad}`}
            src={MAPA_EMBED}
            className="h-full w-full grayscale-[.4] sepia-[.15] transition-[filter] duration-700 hover:grayscale-0 hover:sepia-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
};

export default Contacto;
