import { motion, useReducedMotion } from "framer-motion";

const FRASES = [
  "Menú de nueve tiempos",
  "Producto de la quebrada",
  "Fuego lento",
  "Vinos de altura",
  "Servicio sin apuro",
  "Tres ambientes",
];

// Franja con frases que se desliza sin fin. Las frases van dos veces seguidas:
// al llegar a la mitad (-50%) vuelve al inicio y el salto no se nota.
const Franja = () => {
  const sinMovimiento = useReducedMotion();
  const repetidas = [...FRASES, ...FRASES];

  return (
    <div className="overflow-hidden border-y border-oro/30 bg-oro-brillo py-5" aria-hidden="true">
      <motion.div
        className="flex w-max"
        animate={sinMovimiento ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
      >
        {repetidas.map((frase, i) => (
          <span
            key={i}
            className="flex items-center gap-14 px-7 font-display text-[28px] whitespace-nowrap text-oro-oscuro italic"
          >
            {frase}
            <span className="text-[10px] text-oro not-italic">◆</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default Franja;
