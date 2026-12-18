import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

// Secciones del inicio que muestra el recorrido (id de cada <section>).
const SECCIONES = [
  { id: "inicio", nombre: "Inicio" },
  { id: "cocina", nombre: "Cocina" },
  { id: "menu", nombre: "Menús" },
  { id: "lugar", nombre: "El lugar" },
  { id: "como-reservar", nombre: "Reservas" },
  { id: "resenas", nombre: "Reseñas" },
  { id: "ubicacion", nombre: "Ubicación" },
];

// Recorrido de la página: panel fijo a la derecha (solo en pantallas grandes)
// que marca en qué sección está la persona y permite saltar a otra.
// Cerrado muestra solo los rombos; al pasar el mouse se abre con los nombres.
// Texto que solo aparece con el panel abierto (mouse encima o navegando con teclado).
const ABRE =
  "block max-w-0 overflow-hidden whitespace-nowrap opacity-0 duration-500 group-hover/recorrido:max-w-30 group-hover/recorrido:opacity-100 group-focus-within/recorrido:max-w-30 group-focus-within/recorrido:opacity-100";

const Recorrido = () => {
  const [activa, setActiva] = useState(SECCIONES[0].id);
  const [visible, setVisible] = useState(false);
  const sinMovimiento = useReducedMotion();

  // Línea dorada que se llena a medida que se baja por la página.
  const { scrollYProgress } = useScroll();
  const progreso = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const actualizar = () => {
      const referencia = window.innerHeight * 0.4;
      let actual = SECCIONES[0].id;
      for (const { id } of SECCIONES) {
        const elemento = document.getElementById(id);
        if (elemento && elemento.getBoundingClientRect().top <= referencia) actual = id;
      }
      setActiva(actual);

      // Se muestra después del hero y se esconde al llegar al footer.
      const pie = document.querySelector("footer");
      const llegoAlPie = pie && pie.getBoundingClientRect().top < window.innerHeight * 0.7;
      setVisible(window.scrollY > window.innerHeight * 0.6 && !llegoAlPie);
    };
    actualizar();
    window.addEventListener("scroll", actualizar, { passive: true });
    window.addEventListener("resize", actualizar);
    return () => {
      window.removeEventListener("scroll", actualizar);
      window.removeEventListener("resize", actualizar);
    };
  }, []);

  const irA = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: sinMovimiento ? "auto" : "smooth" });
  };

  return (
    <motion.nav
      aria-label="Recorrido de la página"
      initial={false}
      animate={{ opacity: visible ? 1 : 0, x: visible ? 0 : 16 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className={`group/recorrido fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 border border-oro/25 bg-onix/85 px-2 py-3 backdrop-blur-sm transition-[padding] duration-500 hover:px-4 hover:py-4 focus-within:px-4 focus-within:py-4 xl:block ${
        visible ? "" : "pointer-events-none"
      }`}
    >
      <p className={`${ABRE} mb-0 max-h-0 text-[10px] transition-all group-hover/recorrido:max-h-6 group-focus-within/recorrido:max-h-6 tracking-[0.3em] text-oro-claro uppercase group-hover/recorrido:mb-4 group-focus-within/recorrido:mb-4`}>
        Recorrido
      </p>

      <div className="relative">
        {/* Línea de fondo y línea de progreso */}
        <span aria-hidden="true" className="absolute top-1.5 bottom-1.5 left-[4px] w-px bg-oro/20" />
        <motion.span
          aria-hidden="true"
          style={{ scaleY: progreso }}
          className="absolute top-1.5 bottom-1.5 left-[4px] w-px origin-top bg-oro"
        />

        <ol className="relative grid gap-3">
          {SECCIONES.map(({ id, nombre }) => {
            const esActiva = id === activa;
            return (
              <li key={id} title={nombre}>
                <button
                  type="button"
                  onClick={() => irA(id)}
                  aria-current={esActiva ? "location" : undefined}
                  className="flex cursor-pointer items-center text-left text-xs tracking-[0.12em] focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-oro"
                >
                  <span
                    aria-hidden="true"
                    className={`size-[9px] shrink-0 rotate-45 border transition-colors duration-500 ${
                      esActiva ? "border-oro bg-oro" : "border-oro/60 bg-onix"
                    }`}
                  />
                  <span
                    className={`${ABRE} transition-[max-width,opacity,margin,color] group-hover/recorrido:ml-3 group-focus-within/recorrido:ml-3 ${
                      esActiva ? "text-arena" : "text-arena/50 hover:text-arena"
                    }`}
                  >
                    {nombre}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </motion.nav>
  );
};

export default Recorrido;
