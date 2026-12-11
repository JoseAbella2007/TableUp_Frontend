import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Encabezado from "../components/common/encabezado";
import Manchas from "../components/common/manchas";
import TarjetaIntegrante from "../components/nosotros/tarjeta-integrante";
import { EQUIPO, FOTO_PROYECTO, FOTO_FRASE, TECNOLOGIAS } from "../data/equipo";
import { urlImagen, srcSetImagen } from "../data/medios";

const SUAVE = [0.2, 0.8, 0.2, 1];

// Los párrafos y las tecnologías entran uno detrás de otro.
const grupo = {
  oculto: {},
  visible: { transition: { staggerChildren: 0.15 } },
};
const hijo = {
  oculto: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: SUAVE } },
};
const chip = {
  oculto: { opacity: 0, scale: 0.6 },
  visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 260, damping: 18 } },
};

const FRASE = "Creemos que reservar una mesa tiene que ser tan simple como sentarse a disfrutarla.";

const QuienesSomos = () => {
  const sinMovimiento = useReducedMotion();
  const refFoto = useRef(null);
  const refFrase = useRef(null);

  // Parallax: la foto se mueve un poco más lento que la página al hacer scroll.
  const { scrollYProgress } = useScroll({ target: refFoto, offset: ["start end", "end start"] });
  const yFoto = useTransform(scrollYProgress, [0, 1], sinMovimiento ? [0, 0] : [-40, 40]);

  const { scrollYProgress: progresoFrase } = useScroll({ target: refFrase, offset: ["start end", "end start"] });
  const yFondo = useTransform(progresoFrase, [0, 1], sinMovimiento ? ["0%", "0%"] : ["-12%", "12%"]);

  return (
    <>
      {/* El proyecto */}
      <section className="relative isolate overflow-hidden px-4 py-16 lg:py-24">
        <Manchas />
        <div className="mx-auto max-w-6xl">
          <Encabezado principal etiqueta="Quiénes somos" titulo="Quiénes somos" destacado="y qué es TableUp." />

          <div className="mt-12 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <motion.div
              variants={grupo}
              initial="oculto"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="grid gap-4 text-[17px] text-suave"
            >
              <motion.p variants={hijo}>
                <strong className="font-medium text-tinta">TableUp</strong> es nuestro proyecto final del curso
                Full Stack de RollingCode School: un sistema de reservas de mesas para restaurantes, hecho con React,
                Node.js, Express y MongoDB.
              </motion.p>
              <motion.p variants={hijo}>
                Para mostrarlo creamos <strong className="font-medium text-tinta">Ónix</strong>, un restaurante de
                cocina de autor del norte argentino al pie del cerro San Javier, en Tucumán, con tres menús de pasos: Raíz, Ónix y
                Huerta. En la página cualquier persona puede conocer el lugar y reservar su mesa, y el administrador
                gestiona las mesas, las reservas y los usuarios.
              </motion.p>
              <motion.p variants={hijo}>
                Somos un equipo de tres. Trabajamos con Scrum, en sprints semanales, con el tablero en Trello,
                dailies cortas y revisión de código en GitHub antes de cada merge.
              </motion.p>

              <motion.ul variants={grupo} aria-label="Tecnologías que usamos" className="mt-2 flex flex-wrap gap-2">
                {TECNOLOGIAS.map((t) => (
                  <motion.li
                    key={t.nombre}
                    variants={chip}
                    whileHover={sinMovimiento ? undefined : { y: -3 }}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm ${t.color}`}
                  >
                    <i className={t.icono} aria-hidden="true"></i>
                    {t.nombre}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            {/* El que "mira" si entró en pantalla es el contenedor: la foto recortada no se detecta sola */}
            <motion.div
              ref={refFoto}
              initial="oculto"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="relative"
            >
              {/* Marco dorado corrido que aparece detrás de la foto */}
              <motion.span
                aria-hidden="true"
                variants={{
                  oculto: { opacity: 0, x: 0, y: 0 },
                  visible: { opacity: 1, x: 18, y: 18, transition: { duration: 1.1, delay: 0.5, ease: SUAVE } },
                }}
                className="absolute inset-0 border-2 border-oro"
              />
              <motion.figure
                variants={{
                  oculto: { clipPath: "inset(0 100% 0 0)" },
                  visible: { clipPath: "inset(0 0% 0 0)", transition: { duration: 1.3, ease: SUAVE } },
                }}
                className="relative overflow-hidden border border-oro/30 bg-onix"
              >
                <motion.img
                  style={{ y: yFoto, scale: 1.15 }}
                  src={urlImagen(FOTO_PROYECTO.id, 1200)}
                  srcSet={srcSetImagen(FOTO_PROYECTO.id, [640, 960, 1200])}
                  sizes="(min-width: 1024px) 560px, 100vw"
                  width="1200"
                  height="900"
                  alt={FOTO_PROYECTO.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-4/3 h-auto w-full object-cover"
                />
              </motion.figure>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Filosofía: foto de fondo con parallax, color vino y la frase que aparece palabra por palabra */}
      <section ref={refFrase} className="tema-oscuro relative isolate overflow-hidden px-4 py-20 lg:py-28">
        <motion.img
          aria-hidden="true"
          alt=""
          style={{ y: yFondo, scale: 1.25 }}
          src={urlImagen(FOTO_FRASE, 1600)}
          loading="lazy"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-br from-vino/90 via-onix/85 to-onix/95" />

        <blockquote className="mx-auto max-w-4xl text-center">
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: SUAVE }}
            className="mx-auto mb-8 block h-px w-24 origin-center bg-oro-claro"
          />
          <p className="font-display text-[clamp(28px,4vw,48px)] leading-tight italic">
            <span className="sr-only">{FRASE}</span>
            <motion.span
              aria-hidden="true"
              variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
              initial="oculto"
              whileInView="visible"
              viewport={{ once: true, amount: 0.6 }}
            >
              {`“${FRASE}”`.split(" ").map((palabra, i) => (
                <motion.span
                  key={i}
                  variants={{
                    oculto: { opacity: 0, y: 18, filter: "blur(6px)" },
                    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6 } },
                  }}
                  className="inline-block"
                >
                  {palabra}&nbsp;
                </motion.span>
              ))}
            </motion.span>
          </p>
          <motion.footer
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-6 text-[11px] tracking-[0.3em] text-oro-claro uppercase"
          >
            La idea detrás de TableUp
          </motion.footer>
        </blockquote>
      </section>

      {/* Equipo */}
      <section className="relative isolate overflow-hidden px-4 py-16 lg:py-24">
        <Manchas />
        <div className="mx-auto max-w-6xl">
          <Encabezado
            etiqueta="El equipo"
            titulo="Las personas"
            destacado="detrás de la página."
            bajada="Tres estudiantes de RollingCode que diseñaron, programaron y probaron TableUp de punta a punta."
          />

          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {EQUIPO.map((integrante, i) => (
              <TarjetaIntegrante key={integrante.nombre} integrante={integrante} indice={i} />
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};

export default QuienesSomos;
