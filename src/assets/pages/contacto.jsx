import { motion } from "framer-motion";
import Encabezado from "../components/common/encabezado";
import FormularioContacto from "../components/contacto/formulario-contacto";
import { RESTAURANTE, REDES, TELEFONO_LINK, MAPA_EMBED, MAPA_LINK } from "../data/restaurante";

const aparecer = (demora = 0) => ({
  initial: { opacity: 0, y: 34 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 1, delay: demora, ease: [0.2, 0.8, 0.2, 1] },
});

const Titulo = ({ children }) => (
  <h2 className="font-body text-[11px] tracking-[0.3em] text-oro uppercase">{children}</h2>
);

const Contacto = () => {
  return (
    <section className="px-4 py-16 lg:py-24">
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
          <motion.div {...aparecer()} className="grid content-start gap-6">
            <div className="border-t border-oro/30 pt-4">
              <Titulo>Dirección</Titulo>
              <address className="mt-1 font-display text-2xl leading-tight not-italic">
                {RESTAURANTE.direccion}
                <br />
                {RESTAURANTE.ciudad}
              </address>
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
              <Titulo>Días y horarios</Titulo>
              <dl className="mt-2 grid gap-1">
                {RESTAURANTE.horarios.map((h) => (
                  <div key={h.dias} className="flex flex-wrap justify-between gap-x-4 font-display text-xl">
                    <dt>{h.dias}</dt>
                    <dd className={h.horas === "Cerrado" ? "text-suave italic" : "text-oro-oscuro"}>{h.horas}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="border-t border-oro/30 pt-4">
              <Titulo>Teléfono y correo</Titulo>
              <ul className="mt-2 grid gap-2">
                <li>
                  <a href={TELEFONO_LINK} className="inline-flex items-center gap-3 text-lg hover:text-oro-oscuro">
                    <i className="fa-solid fa-phone w-4 text-oro" aria-hidden="true"></i>
                    {RESTAURANTE.telefono}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${RESTAURANTE.email}`}
                    className="inline-flex items-center gap-3 text-lg break-all hover:text-oro-oscuro"
                  >
                    <i className="fa-solid fa-envelope w-4 text-oro" aria-hidden="true"></i>
                    {RESTAURANTE.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="border-t border-oro/30 pt-4">
              <Titulo>Redes</Titulo>
              <ul className="mt-3 flex gap-3">
                {REDES.map((red) => (
                  <li key={red.nombre}>
                    <a
                      href={red.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${red.nombre} de ${RESTAURANTE.nombre} (se abre en otra pestaña)`}
                      className="grid size-11 place-items-center border border-oro/50 text-lg text-oro-oscuro transition-colors hover:bg-oro hover:text-sobre-oro"
                    >
                      <i className={red.icono} aria-hidden="true"></i>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Formulario */}
          <motion.div {...aparecer(0.15)}>
            <FormularioContacto />
          </motion.div>
        </div>

        {/* Mapa */}
        <motion.div {...aparecer()} className="mt-14 aspect-4/3 overflow-hidden border border-oro/30 bg-card sm:aspect-video lg:aspect-[21/8]">
          <iframe
            title={`Mapa: ${RESTAURANTE.direccion}, ${RESTAURANTE.ciudad}`}
            src={MAPA_EMBED}
            className="h-full w-full grayscale-[.4] sepia-[.15]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
};

export default Contacto;
