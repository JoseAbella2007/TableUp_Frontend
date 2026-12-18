import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { enviarMensajeContacto } from "../../service/contactoService";
import { LIMITES, PATRON_CORREO, PATRON_NOMBRE, validarCampo, validarContacto } from "../../utils/validarContacto";

const VACIO = { nombre: "", correo: "", mensaje: "" };
const CAMPOS = ["nombre", "correo", "mensaje"];

// Rosa claro del bordó: se lee bien sobre el fondo oscuro de Contacto.
const COLOR_ERROR = "text-[#e8a3ad]";

const MENSAJE_ERROR_ENVIO =
  "No pudimos enviar tu mensaje. Revisá tu conexión e intentá de nuevo en unos minutos.";

const FormularioContacto = ({ className = "" }) => {
  const [datos, setDatos] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [tocados, setTocados] = useState({}); // campos que la persona ya dejó (para validar al salir)
  const [estado, setEstado] = useState("listo"); // listo | enviando | enviado | fallo
  const refNombre = useRef(null);
  const refCorreo = useRef(null);
  const refMensaje = useRef(null);

  const enviando = estado === "enviando";

  const cambiar = (e) => {
    const { name, value } = e.target;
    setDatos((d) => ({ ...d, [name]: value }));
    if (estado === "enviado" || estado === "fallo") setEstado("listo");
    // Si el campo ya mostraba un error, se revisa mientras escribe para que el error se vaya solo.
    if (tocados[name] || errores[name]) {
      setErrores((er) => ({ ...er, [name]: validarCampo(name, value) }));
    }
  };

  const salir = (e) => {
    const { name, value } = e.target;
    setTocados((t) => ({ ...t, [name]: true }));
    setErrores((er) => ({ ...er, [name]: validarCampo(name, value) }));
  };

  const enviar = async (e) => {
    e.preventDefault();
    if (enviando) return;

    const nuevosErrores = validarContacto(datos);
    setErrores(nuevosErrores);
    setTocados({ nombre: true, correo: true, mensaje: true });

    const primero = CAMPOS.find((campo) => nuevosErrores[campo]);
    if (primero) {
      // El foco va al primer campo con error, así se ve y se lee qué falta.
      const refs = { nombre: refNombre, correo: refCorreo, mensaje: refMensaje };
      refs[primero].current?.focus();
      return;
    }

    setEstado("enviando");
    try {
      await enviarMensajeContacto(datos);
      setDatos(VACIO);
      setErrores({});
      setTocados({});
      setEstado("enviado");
    } catch (error) {
      // Si el back rechaza algún dato, el error se muestra debajo de ese campo.
      const delBack = error.response?.data?.errores;
      if (Array.isArray(delBack)) {
        const porCampo = Object.fromEntries(
          delBack.filter((d) => CAMPOS.includes(d?.campo)).map((d) => [d.campo, d.mensaje])
        );
        setErrores(porCampo);
      }
      setEstado("fallo"); // lo que escribió la persona se conserva
    }
  };

  // Props comunes de accesibilidad: el error y el contador se leen junto con el campo.
  const ayuda = (campo, extra = "") => ({
    "aria-invalid": errores[campo] ? "true" : "false",
    "aria-describedby": `${campo}-error${extra}`,
  });

  const clasesCampo = (campo) =>
    `mt-2 w-full border bg-card px-4 py-3 text-tinta outline-none transition-colors placeholder:text-suave/70 focus:border-oro focus-visible:ring-2 focus-visible:ring-oro/30 ${
      errores[campo] ? "border-[#e8a3ad]" : "border-oro/40"
    }`;

  const largoMensaje = datos.mensaje.trim().length;

  return (
    <form noValidate onSubmit={enviar} className={`grid gap-5 ${className}`}>
      <h2 className="font-display text-3xl">Escribinos</h2>

      <div>
        <label htmlFor="contacto-nombre" className="text-[11px] tracking-[0.3em] text-oro-oscuro uppercase">
          Nombre <span aria-hidden="true" className="text-oro-claro">*</span>
        </label>
        <input
          ref={refNombre}
          id="contacto-nombre"
          name="nombre"
          type="text"
          autoComplete="name"
          required
          minLength={LIMITES.nombre.min}
          maxLength={LIMITES.nombre.max}
          pattern={PATRON_NOMBRE}
          value={datos.nombre}
          onChange={cambiar}
          onBlur={salir}
          className={clasesCampo("nombre")}
          {...ayuda("nombre")}
        />
        <p id="nombre-error" aria-live="polite" className={`mt-1.5 min-h-5 text-sm ${COLOR_ERROR}`}>
          {errores.nombre}
        </p>
      </div>

      <div>
        <label htmlFor="contacto-correo" className="text-[11px] tracking-[0.3em] text-oro-oscuro uppercase">
          Correo electrónico <span aria-hidden="true" className="text-oro-claro">*</span>
        </label>
        <input
          ref={refCorreo}
          id="contacto-correo"
          name="correo"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          maxLength={LIMITES.correo.max}
          pattern={PATRON_CORREO}
          value={datos.correo}
          onChange={cambiar}
          onBlur={salir}
          className={clasesCampo("correo")}
          {...ayuda("correo")}
        />
        <p id="correo-error" aria-live="polite" className={`mt-1.5 min-h-5 text-sm ${COLOR_ERROR}`}>
          {errores.correo}
        </p>
      </div>

      <div>
        <label htmlFor="contacto-mensaje" className="text-[11px] tracking-[0.3em] text-oro-oscuro uppercase">
          Mensaje <span aria-hidden="true" className="text-oro-claro">*</span>
        </label>
        <textarea
          ref={refMensaje}
          id="contacto-mensaje"
          name="mensaje"
          rows={5}
          required
          minLength={LIMITES.mensaje.min}
          maxLength={LIMITES.mensaje.max}
          value={datos.mensaje}
          onChange={cambiar}
          onBlur={salir}
          className={`${clasesCampo("mensaje")} resize-y`}
          {...ayuda("mensaje", " mensaje-contador")}
        />
        <div className="mt-1.5 flex items-start justify-between gap-4">
          <p id="mensaje-error" aria-live="polite" className={`min-h-5 text-sm ${COLOR_ERROR}`}>
            {errores.mensaje}
          </p>
          <p
            id="mensaje-contador"
            className={`shrink-0 text-sm tabular-nums ${largoMensaje > LIMITES.mensaje.max ? COLOR_ERROR : "text-suave"}`}
          >
            {largoMensaje}/{LIMITES.mensaje.max}
            <span className="sr-only"> caracteres</span>
          </p>
        </div>
      </div>

      <p className="-mt-2 text-xs text-suave">
        <span aria-hidden="true" className="text-oro-claro">*</span> Todos los campos son obligatorios.
      </p>

      <button type="submit" disabled={enviando} className="btn btn-solido justify-self-start px-8 py-3 text-[12px] disabled:cursor-wait disabled:opacity-60">
        {enviando ? (
          <>
            <i className="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Enviando…
          </>
        ) : (
          "Enviar mensaje"
        )}
      </button>

      {/* Avisos del envío: se leen solos con lector de pantalla */}
      <div aria-live="polite" role="status">
        <AnimatePresence>
          {estado === "enviado" && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 border-l-2 border-salvia py-1 pl-4 text-tinta"
            >
              <i className="fa-solid fa-check text-salvia" aria-hidden="true"></i>
              ¡Gracias! Te respondemos a la brevedad.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
      <div aria-live="assertive">
        <AnimatePresence>
          {estado === "fallo" && (
            <motion.p
              role="alert"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 border-l-2 border-[#e8a3ad] py-1 pl-4 text-tinta"
            >
              <i className="fa-solid fa-circle-exclamation text-[#e8a3ad]" aria-hidden="true"></i>
              {MENSAJE_ERROR_ENVIO}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
};

export default FormularioContacto;
