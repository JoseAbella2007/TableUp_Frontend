import { useState } from "react";
import { urlMiniatura, srcSetMiniatura } from "../../data/medios";

// Una foto de la grilla. Es un botón: al tocarla (o Enter/Espacio) abre la vista ampliada.
// El espacio queda reservado con aspect-ratio 4:3, así nada se mueve mientras carga.
const FotoGaleria = ({ foto, onAbrir }) => {
  const [cargada, setCargada] = useState(false);

  return (
    <button
      type="button"
      onClick={onAbrir}
      aria-label={`Ver en grande: ${foto.titulo}`}
      className="group relative block aspect-[4/3] w-full overflow-hidden border border-oro/30 bg-marfil text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-oro-oscuro"
    >
      {/* Mientras carga se ve un fondo suave con un brillo, en vez de un hueco */}
      {!cargada && <span className="absolute inset-0 animate-pulse bg-oro/10" aria-hidden="true"></span>}

      <img
        src={urlMiniatura(foto.id, 800)}
        srcSet={srcSetMiniatura(foto.id)}
        sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        alt={foto.alt}
        width="800"
        height="600"
        loading="lazy"
        decoding="async"
        onLoad={() => setCargada(true)}
        className={`h-full w-full object-cover transition duration-700 group-hover:scale-[1.04] group-hover:opacity-90 ${
          cargada ? "opacity-100" : "opacity-0"
        }`}
      />

      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-t from-onix/85 to-transparent px-4 pt-10 pb-3 text-arena transition duration-500 lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-visible:translate-y-0 lg:group-focus-visible:opacity-100">
        <span className="font-display text-xl italic">{foto.titulo}</span>
        <span className="text-[10px] tracking-[0.25em] text-oro-claro uppercase">{foto.etiqueta}</span>
      </span>
    </button>
  );
};

export default FotoGaleria;
