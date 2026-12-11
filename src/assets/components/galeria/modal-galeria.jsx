import { useEffect, useRef } from "react";
import { urlImagen, srcSetImagen } from "../../data/medios";

// Vista ampliada de la galería.
// - Anterior/siguiente con botones o con las flechas del teclado (de la última vuelve a la primera)
// - Se cierra con la X, con Esc o tocando afuera de la foto
// - Mientras está abierto, la página de fondo no se desplaza y el foco queda adentro del modal
const ModalGaleria = ({ fotos, indice, onCambiar, onCerrar }) => {
  const foto = fotos[indice];
  const total = fotos.length;
  const dialogo = useRef(null);
  const botonCerrar = useRef(null);
  const acciones = useRef({});

  const anterior = () => onCambiar((indice - 1 + total) % total);
  const siguiente = () => onCambiar((indice + 1) % total);

  // Guardamos las funciones actuales para usarlas desde el efecto sin volver a ejecutarlo.
  useEffect(() => {
    acciones.current = { anterior, siguiente, onCerrar };
  });

  useEffect(() => {
    botonCerrar.current?.focus();

    // Bloquea el scroll de la página de fondo
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const alApretarTecla = (e) => {
      if (e.key === "Escape") acciones.current.onCerrar();
      if (e.key === "ArrowLeft") acciones.current.anterior();
      if (e.key === "ArrowRight") acciones.current.siguiente();
      if (e.key === "Tab" && dialogo.current) {
        const enfocables = dialogo.current.querySelectorAll("button");
        const primero = enfocables[0];
        const ultimo = enfocables[enfocables.length - 1];
        if (e.shiftKey && document.activeElement === primero) {
          e.preventDefault();
          ultimo.focus();
        } else if (!e.shiftKey && document.activeElement === ultimo) {
          e.preventDefault();
          primero.focus();
        }
      }
    };

    document.addEventListener("keydown", alApretarTecla);
    return () => {
      document.removeEventListener("keydown", alApretarTecla);
      document.body.style.overflow = overflowAnterior;
    };
  }, []);

  const botonNavegar =
    "grid shrink-0 place-items-center border border-oro/40 bg-onix/70 text-oro-claro transition-colors hover:bg-oro hover:text-onix focus-visible:outline-2 focus-visible:outline-oro-claro";

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-onix/95 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onCerrar()}
    >
      <div
        ref={dialogo}
        role="dialog"
        aria-modal="true"
        aria-label={`Foto ${indice + 1} de ${total}: ${foto.titulo}`}
        className="flex max-h-full w-full max-w-5xl flex-col items-center"
        onMouseDown={(e) => e.target === e.currentTarget && onCerrar()}
      >
        <div className="mb-3 flex w-full items-center justify-between text-arena">
          <span className="text-xs tracking-[0.3em] text-niebla" aria-live="polite">
            {indice + 1} / {total}
          </span>
          <button ref={botonCerrar} type="button" onClick={onCerrar} aria-label="Cerrar" className={`${botonNavegar} size-12`}>
            <i className="fa-solid fa-xmark text-lg" aria-hidden="true"></i>
          </button>
        </div>

        <figure className="flex w-full min-h-0 flex-col items-center">
          {/* Las flechas van afuera de la foto, a los costados, para no taparla ni tapar el texto */}
          <div className="flex w-full items-center justify-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={anterior}
              aria-label="Foto anterior"
              className={`${botonNavegar} size-10 sm:size-12`}
            >
              <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
            </button>
            <img
              key={foto.id}
              src={urlImagen(foto.id, 1400)}
              srcSet={srcSetImagen(foto.id, [640, 1024, 1400])}
              sizes="(min-width: 1024px) 1024px, 100vw"
              alt={foto.alt}
              className="block max-h-[calc(100dvh-17rem)] w-auto min-w-0 max-w-[calc(100%-6rem)] border border-oro/30 object-contain sm:max-h-[calc(100dvh-15rem)] sm:max-w-[calc(100%-8rem)]"
            />
            <button
              type="button"
              onClick={siguiente}
              aria-label="Foto siguiente"
              className={`${botonNavegar} size-10 sm:size-12`}
            >
              <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </button>
          </div>
          <figcaption className="mt-4 max-w-2xl px-2 text-center text-arena">
            <span className="text-[11px] tracking-[0.3em] text-oro-claro uppercase">{foto.etiqueta}</span>
            <span className="mt-1 block font-display text-2xl italic sm:text-3xl">{foto.titulo}</span>
            <span className="mt-1 block text-sm text-niebla">{foto.alt}</span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
};

export default ModalGaleria;
