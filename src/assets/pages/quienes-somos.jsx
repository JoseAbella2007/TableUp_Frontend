import { motion } from "framer-motion";
import Encabezado from "../components/common/encabezado";
import TarjetaIntegrante from "../components/nosotros/tarjeta-integrante";
import { EQUIPO, FOTO_PROYECTO } from "../data/equipo";
import { urlImagen, srcSetImagen } from "../data/medios";

const aparecer = (demora = 0) => ({
  initial: { opacity: 0, y: 34 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 1, delay: demora, ease: [0.2, 0.8, 0.2, 1] },
});

const QuienesSomos = () => {
  return (
    <>
      {/* El proyecto */}
      <section className="px-4 py-16 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <Encabezado principal etiqueta="Quiénes somos" titulo="Quiénes somos" destacado="y qué es TableUp." />

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <motion.div {...aparecer()} className="grid gap-4 text-[17px] text-suave">
              <p>
                <strong className="font-medium text-tinta">TableUp</strong> es nuestro proyecto final del curso
                Full Stack de RollingCode School: un sistema de reservas de mesas para restaurantes, hecho con React,
                Node.js, Express y MongoDB.
              </p>
              <p>
                Para mostrarlo creamos <strong className="font-medium text-tinta">Ónix</strong>, un restaurante de
                cocina de autor del norte argentino en San Miguel de Tucumán, con tres menús de pasos: Raíz, Ónix y
                Huerta. En la página cualquier persona puede conocer el lugar y reservar su mesa, y el administrador
                gestiona las mesas, las reservas y los usuarios.
              </p>
              <p>
                Somos un equipo de tres. Trabajamos con Scrum, en sprints semanales, con el tablero en Trello,
                dailies cortas y revisión de código en GitHub antes de cada merge.
              </p>
            </motion.div>

            <motion.figure {...aparecer(0.15)} className="overflow-hidden border border-oro/30 bg-onix">
              <img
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
          </div>
        </div>
      </section>

      {/* Filosofía */}
      <section className="tema-oscuro px-4 py-16 lg:py-20">
        <motion.blockquote {...aparecer()} className="mx-auto max-w-4xl text-center">
          <p className="font-display text-[clamp(28px,4vw,46px)] leading-tight italic">
            “Creemos que reservar una mesa tiene que ser tan simple como sentarse a disfrutarla.”
          </p>
          <footer className="mt-5 text-[11px] tracking-[0.3em] text-oro uppercase">La idea detrás de TableUp</footer>
        </motion.blockquote>
      </section>

      {/* Equipo */}
      <section className="px-4 py-16 lg:py-24">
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
