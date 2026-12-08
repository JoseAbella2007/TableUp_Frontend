import { motion, useReducedMotion } from "framer-motion";

// Emblema decorativo del hero: el logo en grande con dos anillos que giran y flota suave.
const Emblema = () => {
  const sinMovimiento = useReducedMotion();

  return (
    <motion.div
      className="relative mx-auto aspect-square w-full max-w-70 lg:max-w-105"
      animate={sinMovimiento ? undefined : { y: [0, -14, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 400 400" fill="none" className="h-full w-full overflow-visible">
        <g className="origin-center animate-[spin_60s_linear_infinite] motion-reduce:animate-none">
          <circle cx="200" cy="200" r="190" className="stroke-oro" strokeOpacity=".35" strokeDasharray="2 10" />
        </g>
        <g className="origin-center animate-[spin_90s_linear_infinite_reverse] motion-reduce:animate-none">
          <circle cx="200" cy="200" r="160" className="stroke-oro" strokeOpacity=".5" strokeDasharray="60 14 6 14" />
        </g>
        <g strokeWidth="1.6">
          <path d="M200 40 L360 200 L200 360 L40 200 Z" className="stroke-oro" />
          <path d="M200 95 L305 200 L200 305 L95 200 Z" className="stroke-oro-oscuro" />
          <path d="M130 200 H270" className="stroke-oro" />
          <circle cx="200" cy="150" r="7" className="fill-oro-oscuro" />
        </g>
      </svg>
    </motion.div>
  );
};

export default Emblema;