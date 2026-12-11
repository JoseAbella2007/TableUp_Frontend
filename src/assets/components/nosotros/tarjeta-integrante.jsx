import { useState } from "react";
import { motion } from "framer-motion";
import { urlRetrato } from "../../data/medios";

// Iniciales para cuando todavía no hay foto (o no carga): "José Abella" → "JA".
const iniciales = (nombre) =>
  nombre
    .split(" ")
    .map((parte) => parte[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const TarjetaIntegrante = ({ integrante, indice }) => {
  const [sinFoto, setSinFoto] = useState(!integrante.foto);

  return (
    <motion.li
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, delay: indice * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
      className="flex flex-col items-center border border-oro/30 bg-card px-6 pt-8 pb-7 text-center"
    >
      <div className="size-36 overflow-hidden rounded-full border border-oro/50 bg-onix">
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
            sizes="144px"
            width="144"
            height="144"
            alt={`Foto de ${integrante.nombre}`}
            loading="lazy"
            decoding="async"
            onError={() => setSinFoto(true)}
            className="h-full w-full object-cover"
          />
        )}
      </div>

      <h3 className="mt-5 text-3xl">{integrante.nombre}</h3>
      <p className="mt-1 text-[11px] tracking-[0.3em] text-oro-oscuro uppercase">{integrante.rol}</p>
      <p className="mt-3 text-sm text-suave">{integrante.descripcion}</p>

      {integrante.github && (
        <a
          href={integrante.github}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 text-sm text-oro-oscuro underline-offset-4 hover:underline"
        >
          <i className="fa-brands fa-github" aria-hidden="true"></i>
          GitHub<span className="sr-only"> de {integrante.nombre}</span>
        </a>
      )}
    </motion.li>
  );
};

export default TarjetaIntegrante;
