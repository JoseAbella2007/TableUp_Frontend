import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { suscribirAvisos } from "../../utils/avisos";

const ESTILOS = {
  exito: { icono: "fa-solid fa-circle-check", color: "text-salvia", barra: "bg-salvia", nombre: "Éxito" },
  error: { icono: "fa-solid fa-circle-exclamation", color: "text-[#e07a6a]", barra: "bg-vino", nombre: "Error" },
  advertencia: { icono: "fa-solid fa-triangle-exclamation", color: "text-oro-claro", barra: "bg-oro", nombre: "Atención" },
  info: { icono: "fa-solid fa-circle-info", color: "text-oro-claro", barra: "bg-oro-claro", nombre: "Aviso" },
};

// Un aviso: se cierra solo al terminar el tiempo (se pausa con el mouse o el foco encima) o con la X.
const Aviso = ({ aviso, onCerrar }) => {
  const sinMovimiento = useReducedMotion();
  const [pausado, setPausado] = useState(false);
  const restante = useRef(aviso.duracion);
  const inicio = useRef(0);
  const estilo = ESTILOS[aviso.tipo] ?? ESTILOS.info;

  useEffect(() => {
    if (pausado) return;
    inicio.current = Date.now();
    const temporizador = setTimeout(() => onCerrar(aviso.id), restante.current);
    return () => {
      clearTimeout(temporizador);
      restante.current -= Date.now() - inicio.current;
    };
  }, [pausado, aviso.id, onCerrar]);

  return (
    <motion.li
      layout={!sinMovimiento}
      initial={{ opacity: 0, x: sinMovimiento ? 0 : 60, scale: 0.96 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: sinMovimiento ? 0 : 60, transition: { duration: 0.2 } }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
      role={aviso.tipo === "error" ? "alert" : "status"}
      className="pointer-events-auto relative overflow-hidden border border-oro/30 bg-onix-claro text-arena shadow-[0_18px_40px_-18px_rgba(0,0,0,0.7)]"
    >
      <div className="flex items-start gap-3 py-3.5 pr-3 pl-4">
        <i className={`${estilo.icono} ${estilo.color} mt-0.5 text-lg`} aria-hidden="true"></i>
        <div className="min-w-0 flex-1">
          <p className="font-medium">
            <span className="sr-only">{estilo.nombre}: </span>
            {aviso.titulo}
          </p>
          {aviso.mensaje && <p className="mt-0.5 text-sm text-niebla">{aviso.mensaje}</p>}
        </div>
        <button
          type="button"
          onClick={() => onCerrar(aviso.id)}
          aria-label="Cerrar aviso"
          className="grid size-8 shrink-0 place-items-center text-niebla transition-colors hover:text-arena focus-visible:outline-2 focus-visible:outline-oro"
        >
          <i className="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
      </div>
      {/* Barra que muestra cuánto falta para que se cierre (se frena con el mouse encima) */}
      {!sinMovimiento && (
        <span
          aria-hidden="true"
          className={`absolute bottom-0 left-0 h-0.5 w-full origin-left ${estilo.barra}`}
          style={{
            animation: `encoger ${aviso.duracion}ms linear forwards`,
            animationPlayState: pausado ? "paused" : "running",
          }}
        />
      )}
    </motion.li>
  );
};

// Contenedor de avisos. Va una sola vez en el layout.
// Arriba a la derecha en la compu; abajo y a todo el ancho en el celular.
// Los lectores de pantalla anuncian los errores enseguida (assertive) y el resto sin interrumpir (polite).
const Avisos = () => {
  const [lista, setLista] = useState([]);

  useEffect(
    () =>
      suscribirAvisos((aviso) =>
        // Máximo 4 a la vez: si llega uno más, se va el más viejo.
        setLista((actual) => [...actual, aviso].slice(-4))
      ),
    []
  );

  const cerrar = useCallback((id) => setLista((actual) => actual.filter((a) => a.id !== id)), []);

  const errores = lista.filter((a) => a.tipo === "error");
  const otros = lista.filter((a) => a.tipo !== "error");

  const pila = (items) => (
    <AnimatePresence initial={false}>
      {items.map((aviso) => (
        <Aviso key={aviso.id} aviso={aviso} onCerrar={cerrar} />
      ))}
    </AnimatePresence>
  );

  return (
    <div className="pointer-events-none fixed inset-x-3 bottom-3 z-[70] grid gap-2 sm:inset-x-auto sm:top-22 sm:right-4 sm:bottom-auto sm:w-96">
      <ul aria-live="assertive" aria-relevant="additions" className="grid gap-2">
        {pila(errores)}
      </ul>
      <ul aria-live="polite" aria-relevant="additions" className="grid gap-2">
        {pila(otros)}
      </ul>
    </div>
  );
};

export default Avisos;
