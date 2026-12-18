import { motion } from "framer-motion";
import FormularioContacto from "../components/contacto/formulario-contacto";
import { RESTAURANTE, REDES, TELEFONO_LINK, MAPA_EMBED, MAPA_LINK, diaDeHoy } from "../data/restaurante";

const SUAVE = [0.2, 0.8, 0.2, 1];

const aparecer = (demora = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.9, delay: demora, ease: SUAVE },
});

const Etiqueta = ({ children }) => (
  <h2 className="text-[11px] tracking-[0.3em] text-oro-oscuro uppercase">{children}</h2>
);

const Horarios = ({ hoy }) => (
  <ul className="mt-2 grid gap-1">
    {RESTAURANTE.horarios.map((h) => {
      const esHoy = h.semana?.includes(hoy);
      return (
        <li key={h.dias} className="flex flex-wrap items-baseline justify-between gap-x-6">
          <span>
            {h.dias}
            {esHoy && <span className="ml-2 text-[10px] tracking-[0.25em] text-oro-oscuro uppercase">· Hoy</span>}
          </span>
          <span className={`font-display text-lg ${h.horas === "Cerrado" ? "text-suave italic" : ""}`}>{h.horas}</span>
        </li>
      );
    })}
  </ul>
);

const Redes = ({ clase = "" }) => (
  <ul className="mt-3 flex gap-3">
    {REDES.map((red) => (
      <li key={red.nombre}>
        <a
          href={red.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${red.nombre} de ${RESTAURANTE.nombre} (se abre en otra pestaña)`}
          className={`grid size-10 place-items-center rounded-full border border-oro/50 text-oro-oscuro transition-colors hover:bg-oro hover:text-sobre-oro ${clase}`}
        >
          <i className={red.icono} aria-hidden="true"></i>
        </a>
      </li>
    ))}
  </ul>
);

const ComoLlegar = () => (
  <a
    href={MAPA_LINK}
    target="_blank"
    rel="noopener noreferrer"
    className="mt-2 inline-flex items-center gap-2 text-[11px] tracking-[0.25em] text-oro-oscuro uppercase underline-offset-4 hover:underline"
  >
    Cómo llegar <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
    <span className="sr-only"> (se abre en otra pestaña)</span>
  </a>
);

const Mapa = ({ clase = "" }) => (
  <motion.div {...aparecer()} className={`aspect-4/3 overflow-hidden border border-oro/30 sm:aspect-video lg:aspect-[21/8] ${clase}`}>
    <iframe
      title={`Mapa: ${RESTAURANTE.direccion}, ${RESTAURANTE.ciudad}`}
      src={MAPA_EMBED}
      className="h-full w-full grayscale-[.5] transition-[filter] duration-700 hover:grayscale-0"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    ></iframe>
  </motion.div>
);

const Encabezado = ({ centrado = false }) => (
  <header className={centrado ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
    <motion.p {...aparecer()} className={`flex items-center gap-3.5 text-[11px] tracking-[0.38em] text-oro-oscuro uppercase before:h-px before:w-10 before:bg-oro ${centrado ? "justify-center after:h-px after:w-10 after:bg-oro" : ""}`}>
      Contacto
    </motion.p>
    <motion.h1 {...aparecer(0.1)} className="mt-5 text-[clamp(36px,4.6vw,58px)] leading-[1.05]">
      Contacto, <em className="text-oro-oscuro">hablemos.</em>
    </motion.h1>
    <motion.p {...aparecer(0.2)} className={`mt-4 text-suave ${centrado ? "mx-auto max-w-[52ch]" : "max-w-[52ch]"}`}>
      ¿Una consulta, un evento o una celebración especial? Escribinos o llamanos y te respondemos a la brevedad.
    </motion.p>
  </header>
);

// Contacto centrado: datos en tres columnas y el formulario angosto en el medio, sobre fondo verde mate.
const Contacto = () => {
  const hoy = diaDeHoy();
  return (
    <section className="tema-oscuro bg-[color-mix(in_oklab,var(--color-salvia)_32%,var(--color-onix))] px-4 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <Encabezado centrado />
        <motion.div {...aparecer(0.1)} className="mt-14 grid gap-10 border-y border-oro/30 py-10 text-center md:grid-cols-[1fr_1.3fr_1fr] md:divide-x md:divide-oro/30">
          <div className="px-4">
            <Etiqueta>Dirección</Etiqueta>
            <address className="mt-3 font-display text-xl leading-snug not-italic">
              {RESTAURANTE.direccion}<br />{RESTAURANTE.ciudad}
            </address>
            <p className="text-sm text-suave">{RESTAURANTE.referencia}</p>
            <ComoLlegar />
          </div>
          <div className="px-4 text-left md:px-8">
            <div className="text-center"><Etiqueta>Horarios</Etiqueta></div>
            <Horarios hoy={hoy} />
          </div>
          <div className="px-4">
            <Etiqueta>Teléfono y correo</Etiqueta>
            <p className="mt-3"><a href={TELEFONO_LINK} className="font-display text-xl hover:text-oro-oscuro">{RESTAURANTE.telefono}</a></p>
            <p><a href={`mailto:${RESTAURANTE.email}`} className="font-display text-xl break-all hover:text-oro-oscuro">{RESTAURANTE.email}</a></p>
            <div className="flex justify-center"><Redes /></div>
          </div>
        </motion.div>
        <motion.div {...aparecer(0.1)} className="mx-auto mt-16 max-w-2xl">
          <FormularioContacto className="border border-oro/30 bg-onix/35 p-6 sm:p-10" />
        </motion.div>
        <Mapa clase="mt-16" />
      </div>
    </section>
  );
};

export default Contacto;
