import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

// Número que cuenta desde 0 hasta "valor" la primera vez que aparece en pantalla.
const Contador = ({ valor }) => {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true, amount: 0.4 });
  const sinMovimiento = useReducedMotion();
  const [numero, setNumero] = useState(0);

  useEffect(() => {
    if (!visible) return;
    // Si la persona pidió menos movimiento, el número aparece directo (duración 0).
    const animacion = animate(0, valor, {
      duration: sinMovimiento ? 0 : 1.4,
      ease: "easeOut",
      onUpdate: (n) => setNumero(Math.round(n)),
    });
    return () => animacion.stop();
  }, [visible, valor, sinMovimiento]);

  return <span ref={ref}>{numero}</span>;
};

export default Contador;