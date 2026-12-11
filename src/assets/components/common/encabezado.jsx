import { motion } from "framer-motion";

// Encabezado de sección del mockup: etiqueta dorada con línea, título grande y bajada opcional.
// Se reutiliza en el inicio, Galería, Quiénes somos y Contacto.
// "principal" lo dibuja como h1 (el título de la página); si no, es un h2 (título de sección).
const Encabezado = ({ etiqueta, titulo, destacado, bajada, principal = false }) => {
  const Titulo = principal ? motion.h1 : motion.h2;
  const aparecer = (demora) => ({
    initial: { opacity: 0, y: 34 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.5 },
    transition: { duration: 1, delay: demora, ease: [0.2, 0.8, 0.2, 1] },
  });

  return (
    <header>
      <motion.p
        {...aparecer(0)}
        className="flex items-center gap-3.5 text-xs tracking-[0.38em] text-oro uppercase before:h-px before:w-10 before:bg-oro"
      >
        {etiqueta}
      </motion.p>

      <Titulo {...aparecer(0.1)} className="mt-4.5 text-[clamp(38px,5.4vw,68px)]">
        {titulo}
        {destacado && (
          <>
            <br />
            <em className="text-oro-oscuro">{destacado}</em>
          </>
        )}
      </Titulo>

      {bajada && (
        <motion.p {...aparecer(0.2)} className="mt-5 max-w-[56ch] text-[17px] text-suave">
          {bajada}
        </motion.p>
      )}
    </header>
  );
};

export default Encabezado;