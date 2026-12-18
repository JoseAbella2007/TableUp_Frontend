import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { RUTAS } from "../../routes/rutas";
import Emblema from "./emblema";
import Datos from "./datos";
import FondoHero from "./fondo-hero";
import { hayCloudinary } from "../../data/medios";
import { RESTAURANTE } from "../../data/restaurante";

// Animación de entrada: cada elemento aparece subiendo, uno después del otro.
const aparecer = (demora = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay: demora, ease: [0.2, 0.8, 0.2, 1] },
});

const Hero = () => {
  return (
    <section
      id="inicio"
      className="tema-oscuro relative overflow-hidden bg-[radial-gradient(ellipse_at_70%_30%,rgba(168,132,58,.16)_0,transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(168,132,58,.08)_0,transparent_50%)] px-4 pt-11 pb-18 lg:pt-21"
    >
      <FondoHero />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <motion.p {...aparecer(0)} className="mb-5 flex items-center gap-2.5 text-oro-oscuro">
            <span aria-hidden="true">★ ★</span>
            <span className="text-xs tracking-[0.34em] text-oro">COCINA DE AUTOR · YERBA BUENA, TUCUMÁN</span>
          </motion.p>

          <motion.h1 {...aparecer(0.15)} className="text-[clamp(44px,6.6vw,96px)] leading-[1.02] font-light tracking-tight">
            Una mesa te espera
            <br />
            en <em className="text-oro-oscuro">Ónix.</em>
          </motion.h1>

          <motion.p {...aparecer(0.35)} className="mt-6 max-w-[46ch] text-lg text-suave">
            Cocina de autor con producto del norte, a la luz de las velas. Reservá en minutos y elegí
            tu mesa en el salón, el ventanal o el patio.
          </motion.p>

          <motion.div {...aparecer(0.5)} className="mt-9 flex flex-wrap gap-4">
            <Link to={RUTAS.RESERVAS} className="btn btn-solido">
              Reservar mesa
            </Link>
            <a href="#menu" className="btn">
              Ver el menú
            </a>
          </motion.div>

          {/* Horarios en una línea, salen de data/restaurante.js */}
          <motion.p {...aparecer(0.65)} className="mt-7 text-xs tracking-[0.2em] text-suave uppercase">
            {RESTAURANTE.horarios
              .filter((h) => h.horas !== "Cerrado")
              .map((h) => `${h.dias} ${h.horas}`)
              .join(" · ")}
          </motion.p>
        </div>

        {/* Sin video, el emblema ocupa la derecha. En celular va arriba del texto (order-first). */}
        {!hayCloudinary && (
          <div className="order-first lg:order-none">
            <Emblema />
          </div>
        )}
      </div>

      <div className="relative">
        <Datos />
      </div>
    </section>
  );
};

export default Hero;
