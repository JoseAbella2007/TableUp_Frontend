import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { urlRetrato } from "../../data/medios";

// Iniciales para cuando todavía no hay foto (o no carga): "José Abella" → "JA".
const iniciales = (nombre) =>
  nombre
    .split(" ")
    .map((parte) => parte[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

// Color de acento de cada tarjeta (barra de arriba, rol y aro de la foto).
const ACENTOS = [
  { barra: "from-oro to-oro-claro", rol: "bg-oro/15 text-oro-oscuro" },
  { barra: "from-salvia to-oro-claro", rol: "bg-salvia/15 text-salvia" },
  { barra: "from-vino to-oro", rol: "bg-vino/10 text-vino" },
];

const TarjetaIntegrante = ({ integrante, indice }) => {
  const [sinFoto, setSinFoto] = useState(!integrante.foto);
  const sinMovimiento = useReducedMotion();
  const acento = ACENTOS[indice % ACENTOS.length];

  return (
    <motion.li
      initial={{ opacity: 0, y: 60, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: "spring", stiffness: 90, damping: 16, delay: indice * 0.15 }}
      whileHover={sinMovimiento ? undefined : { y: -10 }}
      className="group relative flex flex-col items-center overflow-hidden border border-oro/30 bg-card px-6 pt-10 pb-7 text-center shadow-[0_10px_30px_-20px_rgba(15,20,18,0.5)] transition-[border-color,box-shadow] duration-500 hover:border-oro hover:shadow-[0_24px_50px_-24px_rgba(168,132,58,0.6)]"
    >
      {/* Barra de color arriba que se agranda al pasar el mouse */}
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-1.5 bg-linear-to-r ${acento.barra} transition-[height] duration-500 group-hover:h-2.5`}
      />

      {/* Foto con aro dorado que gira despacio */}
      <div className="relative size-40">
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[conic-gradient(var(--color-oro),var(--color-vino),var(--color-salvia),var(--color-oro-claro),var(--color-oro))]"
          animate={sinMovimiento ? undefined : { rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        />
        <div className="absolute inset-1 overflow-hidden rounded-full bg-onix">
          {sinFoto ? (
            <span
              className="grid h-full w-full place-items-center font-display text-4xl text-oro-claro"
              aria-hidden="true"
            >
              {iniciales(integrante.nombre)}
            </span>
          ) : (
            <img
              src={urlRetrato(integrante.foto, 400)}
              srcSet={`${urlRetrato(integrante.foto, 300)} 300w, ${urlRetrato(integrante.foto, 400)} 400w`}
              sizes="152px"
              width="152"
              height="152"
              alt={`Foto de ${integrante.nombre}`}
              loading="lazy"
              decoding="async"
              onError={() => setSinFoto(true)}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          )}
        </div>
      </div>

      <h3 className="mt-5 text-3xl">{integrante.nombre}</h3>
      <p className={`mt-2 rounded-full px-3 py-1 text-[11px] tracking-[0.22em] uppercase ${acento.rol}`}>
        {integrante.rol}
      </p>
      <p className="mt-3 text-sm text-suave">{integrante.descripcion}</p>

      {integrante.github && (
        <a
          href={integrante.github}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 text-sm text-oro-oscuro underline-offset-4 hover:underline"
        >
          <i className="fa-brands fa-github transition-transform duration-300 group-hover:rotate-12" aria-hidden="true"></i>
          GitHub<span className="sr-only"> de {integrante.nombre}</span>
        </a>
      )}
    </motion.li>
  );
};

export default TarjetaIntegrante;
