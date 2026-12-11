import { motion, useReducedMotion } from "framer-motion";

// Manchas de color difuminadas que se mueven despacio en el fondo de una sección.
// Son solo decoración: no se leen con lector de pantalla y no reciben clics.
const MANCHAS = [
  { color: "bg-oro/25", tamano: "size-[420px]", posicion: "-top-32 -left-24", mover: { x: [0, 60, 0], y: [0, 40, 0] }, duracion: 18 },
  { color: "bg-vino/20", tamano: "size-[360px]", posicion: "top-1/3 -right-28", mover: { x: [0, -50, 0], y: [0, 60, 0] }, duracion: 22 },
  { color: "bg-salvia/20", tamano: "size-[300px]", posicion: "-bottom-24 left-1/3", mover: { x: [0, 40, 0], y: [0, -40, 0] }, duracion: 20 },
];

const Manchas = () => {
  const sinMovimiento = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {MANCHAS.map((m) => (
        <motion.span
          key={m.posicion}
          className={`absolute rounded-full blur-3xl ${m.color} ${m.tamano} ${m.posicion}`}
          animate={sinMovimiento ? undefined : m.mover}
          transition={{ duration: m.duracion, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
};

export default Manchas;
