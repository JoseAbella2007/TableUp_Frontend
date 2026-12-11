import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Encabezado from "../common/encabezado";
import { RUTAS } from "../../routes/rutas";
import { RESTAURANTE, MAPA_EMBED, MAPA_LINK } from "../../data/restaurante";

// Horarios y ubicación del restaurante, con mapa y llamado a reservar.
const Ubicacion = () => {
  return (
    <section id="ubicacion" className="tema-oscuro scroll-mt-19 px-4 py-19 lg:py-26">
      <div className="mx-auto max-w-6xl">
        <Encabezado etiqueta="Visitanos" titulo="Te esperamos," destacado="sin apuro." />

        <div className="mt-12 grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
            className="grid content-start gap-6.5"
          >
            <div className="border-t border-oro/30 pt-4">
              <h3 className="font-body text-[11px] tracking-[0.3em] text-oro uppercase">Horarios</h3>
              <dl className="mt-2 grid gap-1">
                {RESTAURANTE.horarios.map((h) => (
                  <div key={h.dias} className="flex flex-wrap justify-between gap-x-4 font-display text-2xl">
                    <dt>{h.dias}</dt>
                    <dd className={h.horas === "Cerrado" ? "text-suave italic" : "text-oro-oscuro"}>{h.horas}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="border-t border-oro/30 pt-4">
              <h3 className="font-body text-[11px] tracking-[0.3em] text-oro uppercase">Dirección</h3>
              <p className="mt-1 font-display text-2xl leading-tight">
                {RESTAURANTE.direccion}
                <br />
                {RESTAURANTE.ciudad}
              </p>
              <p className="mt-1 text-sm text-suave italic">{RESTAURANTE.referencia}</p>
              <a
                href={MAPA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-sm tracking-[0.12em] text-oro-oscuro uppercase underline-offset-4 hover:underline"
              >
                <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
                Cómo llegar
              </a>
            </div>

            <div className="border-t border-oro/30 pt-4">
              <h3 className="font-body text-[11px] tracking-[0.3em] text-oro uppercase">Reservas</h3>
              <p className="mt-1 text-suave">Reservá online y elegí tu mesa en el plano del salón.</p>
              <Link to={RUTAS.RESERVAS} className="btn btn-solido mt-4">
                Reservar mesa
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.2, 0.8, 0.2, 1] }}
            className="aspect-4/3 overflow-hidden border border-oro/30 bg-card lg:aspect-auto lg:min-h-105"
          >
            <iframe
              title={`Mapa: ${RESTAURANTE.direccion}, ${RESTAURANTE.ciudad}`}
              src={MAPA_EMBED}
              className="h-full w-full grayscale-[.4] sepia-[.15]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Ubicacion;
