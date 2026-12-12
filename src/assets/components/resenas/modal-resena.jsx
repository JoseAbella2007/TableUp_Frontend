import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ElegirEstrellas } from "./estrellas";
import { crearResena } from "../../service/resenasService";
import { analizarError } from "../../utils/errores";
import { COMENTARIO_MAX, COMENTARIO_MIN, validarResena } from "../../utils/validarResena";

const fechaLarga = (fecha) =>
  new Date(`${fecha}T12:00:00`).toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" });

// Modal para dejar una reseña de una reserva cumplida.
// onEnviada se llama cuando el back la guardó (o cuando ya estaba reseñada: 409).
const ModalResena = ({ reserva, onCerrar, onEnviada }) => {
  const [estrellas, setEstrellas] = useState(0);
  const [comentario, setComentario] = useState("");
  const [intentoEnviar, setIntentoEnviar] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [errorServidor, setErrorServidor] = useState(null);
  const dialogo = useRef(null);
  const cerrarRef = useRef(onCerrar);

  useEffect(() => {
    cerrarRef.current = onCerrar;
  }, [onCerrar]);

  // Al abrir: foco en el modal, Escape cierra, Tab no se escapa y el fondo no se mueve.
  useEffect(() => {
    dialogo.current?.querySelector("input")?.focus();
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const alApretarTecla = (e) => {
      if (e.key === "Escape") cerrarRef.current();
      if (e.key !== "Tab" || !dialogo.current) return;
      const enfocables = [...dialogo.current.querySelectorAll("input, textarea, button:not([disabled])")].filter(
        (el) => el.type !== "radio" || el.checked || !dialogo.current.querySelector('input[type="radio"]:checked')
      );
      const primero = enfocables[0];
      const ultimo = enfocables[enfocables.length - 1];
      if (e.shiftKey && document.activeElement === primero) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primero.focus();
      }
    };

    document.addEventListener("keydown", alApretarTecla);
    return () => {
      document.removeEventListener("keydown", alApretarTecla);
      document.body.style.overflow = overflowAnterior;
    };
  }, []);

  const errores = validarResena({ estrellas, comentario });
  const mostrar = (campo) => intentoEnviar && errores[campo];
  const largo = comentario.trim().length;

  const enviar = async (e) => {
    e.preventDefault();
    setIntentoEnviar(true);
    if (Object.keys(errores).length || enviando) return;

    setEnviando(true);
    setErrorServidor(null);
    try {
      await crearResena({ reserva: reserva._id, estrellas, comentario });
      onEnviada(reserva._id, "creada");
    } catch (error) {
      const info = analizarError(error);
      if (info.estado === 401) return; // api.js ya cerró la sesión y mandó al login
      if (info.estado === 409) {
        onEnviada(reserva._id, "ya-existia");
        return;
      }
      // 400 y 403: además del mensaje general, mostramos lo que explica el back
      // (por ejemplo "Vas a poder dejar tu reseña después de tu visita").
      const delBack = error.response?.data?.mensaje;
      const detalles =
        info.detalles?.length > 0 ? info.detalles : delBack && delBack !== info.mensaje ? [delBack] : [];
      setErrorServidor({ ...info, detalles });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
      onMouseDown={(e) => e.target === e.currentTarget && onCerrar()}
    >
      <motion.div
        ref={dialogo}
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-modal-resena"
        aria-describedby="detalle-modal-resena"
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        className="tema-oscuro relative w-full max-w-lg overflow-hidden border border-oro/40 p-6 shadow-2xl sm:p-8"
      >
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-oro via-vino to-salvia" />
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="titulo-modal-resena" className="text-4xl">
              Dejá tu reseña
            </h2>
            <p id="detalle-modal-resena" className="mt-1 text-sm text-niebla first-letter:uppercase">
              {fechaLarga(reserva.fecha)} · {reserva.horario} h · {reserva.comensales}{" "}
              {reserva.comensales === 1 ? "comensal" : "comensales"}
            </p>
          </div>
          <button
            type="button"
            onClick={onCerrar}
            className="grid size-10 shrink-0 place-items-center border border-oro/30 text-oro-oscuro hover:border-oro"
            aria-label="Cerrar"
          >
            <i className="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </div>

        <form noValidate onSubmit={enviar} className="mt-6 grid gap-5">
          <div>
            <ElegirEstrellas
              valor={estrellas}
              onCambiar={(n) => {
                setEstrellas(n);
                setErrorServidor(null);
              }}
              error={mostrar("estrellas")}
              idError="resena-estrellas-error"
            />
            <p id="resena-estrellas-error" aria-live="polite" className="mt-1.5 min-h-5 text-sm text-[#e07a6a]">
              {mostrar("estrellas")}
            </p>
          </div>

          <div>
            <label htmlFor="resena-comentario" className="text-[11px] tracking-[0.3em] text-oro uppercase">
              Tu comentario <span aria-hidden="true" className="text-[#e07a6a]">*</span>
            </label>
            <textarea
              id="resena-comentario"
              rows={5}
              required
              minLength={COMENTARIO_MIN}
              maxLength={COMENTARIO_MAX}
              value={comentario}
              onChange={(e) => {
                setComentario(e.target.value);
                setErrorServidor(null);
              }}
              placeholder="¿Qué te gustó? ¿Qué plato recomendarías?"
              aria-invalid={mostrar("comentario") ? "true" : "false"}
              aria-describedby="resena-comentario-error resena-comentario-contador"
              className={`mt-1.5 w-full resize-y border bg-onix px-3.5 py-2.5 text-tinta outline-none transition-colors placeholder:text-niebla/60 focus:border-oro ${
                mostrar("comentario") ? "border-[#e07a6a]" : "border-oro/30"
              }`}
            />
            <div className="mt-1.5 flex items-start justify-between gap-4">
              <p id="resena-comentario-error" aria-live="polite" className="min-h-5 text-sm text-[#e07a6a]">
                {mostrar("comentario")}
              </p>
              <p id="resena-comentario-contador" className="shrink-0 text-sm text-niebla tabular-nums">
                {largo}/{COMENTARIO_MAX}
                <span className="sr-only"> caracteres</span>
              </p>
            </div>
          </div>

          {errorServidor && (
            <div role="alert" className="border border-[#e07a6a]/50 bg-[#e07a6a]/10 px-4 py-3 text-sm">
              <p className="font-medium">{errorServidor.mensaje}</p>
              {errorServidor.detalles?.length > 0 && (
                <ul className="mt-1 list-inside list-disc">
                  {errorServidor.detalles.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              )}
              {errorServidor.accion && <p className="mt-1 text-niebla">{errorServidor.accion}</p>}
            </div>
          )}

          <div className="flex flex-wrap justify-end gap-3">
            <button type="button" onClick={onCerrar} className="btn">
              Cancelar
            </button>
            <button type="submit" disabled={enviando} className="btn btn-solido disabled:cursor-wait disabled:opacity-60">
              {enviando ? (
                <>
                  <i className="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Enviando…
                </>
              ) : (
                "Publicar reseña"
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default ModalResena;
