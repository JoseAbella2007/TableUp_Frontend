import { useEffect, useRef, useState } from "react";
import { ZONAS, CAPACIDAD_MIN, CAPACIDAD_MAX, NOMBRE_MAX } from "../../data/mesas";

const VACIA = { nombre: "", zona: "", capacidad: "", activa: true };

// Compara nombres sin importar mayúsculas, tildes ni espacios de más.
const normalizar = (texto) =>
  texto.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

// Devuelve un objeto con el error de cada campo (vacío si está todo bien).
const validar = (valores, mesas, idActual) => {
  const errores = {};
  const nombre = valores.nombre.trim();

  if (!nombre) errores.nombre = "El nombre es obligatorio.";
  else if (nombre.length > NOMBRE_MAX) errores.nombre = `El nombre admite hasta ${NOMBRE_MAX} caracteres.`;
  else if (mesas.some((m) => m._id !== idActual && normalizar(m.nombre) === normalizar(nombre)))
    errores.nombre = "Ya existe una mesa con ese nombre.";

  if (!ZONAS.some((z) => z.valor === valores.zona)) errores.zona = "Elegí una zona.";

  const capacidad = Number(valores.capacidad);
  if (valores.capacidad === "") errores.capacidad = "La capacidad es obligatoria.";
  else if (!Number.isInteger(capacidad) || capacidad < CAPACIDAD_MIN || capacidad > CAPACIDAD_MAX)
    errores.capacidad = `Ingresá un número entero entre ${CAPACIDAD_MIN} y ${CAPACIDAD_MAX}.`;

  return errores;
};

// Modal para crear o editar una mesa. Si recibe "mesa", carga sus datos (modo editar).
// onGuardar debe devolver una promesa; si falla con un error 400 o 409 ya analizado,
// el modal lo muestra en el formulario.
const ModalMesa = ({ mesa, mesas, onGuardar, onCerrar }) => {
  const editando = Boolean(mesa);
  const [valores, setValores] = useState(() =>
    editando
      ? { nombre: mesa.nombre, zona: mesa.zona, capacidad: String(mesa.capacidad), activa: mesa.activa }
      : VACIA
  );
  const [tocados, setTocados] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [errorServidor, setErrorServidor] = useState(null);
  const [nombreRepetido, setNombreRepetido] = useState("");
  const dialogo = useRef(null);
  const primerCampo = useRef(null);
  const cerrarRef = useRef(onCerrar);

  // Guardamos la última versión de onCerrar sin volver a ejecutar el efecto de abajo.
  useEffect(() => {
    cerrarRef.current = onCerrar;
  }, [onCerrar]);

  const errores = validar(valores, mesas, mesa?._id);
  if (nombreRepetido && normalizar(valores.nombre) === normalizar(nombreRepetido) && !errores.nombre) {
    errores.nombre = "Ya existe una mesa con ese nombre.";
  }
  const hayErrores = Object.keys(errores).length > 0;

  // Al abrir: foco en el primer campo. Escape cierra y Tab no se escapa del modal.
  useEffect(() => {
    primerCampo.current?.focus();

    const alApretarTecla = (e) => {
      if (e.key === "Escape") cerrarRef.current();
      if (e.key !== "Tab" || !dialogo.current) return;
      const enfocables = dialogo.current.querySelectorAll("input, select, button:not([disabled])");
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
    return () => document.removeEventListener("keydown", alApretarTecla);
  }, []);

  const cambiar = (e) => {
    const { name, value, type, checked } = e.target;
    setValores((v) => ({ ...v, [name]: type === "checkbox" ? checked : value }));
    setTocados((t) => ({ ...t, [name]: true }));
    setErrorServidor(null);
  };

  const salir = (e) => setTocados((t) => ({ ...t, [e.target.name]: true }));

  const enviar = async (e) => {
    e.preventDefault();
    setTocados({ nombre: true, zona: true, capacidad: true });
    if (hayErrores || enviando) return;

    setEnviando(true);
    try {
      await onGuardar({
        nombre: valores.nombre.trim(),
        zona: valores.zona,
        capacidad: Number(valores.capacidad),
        activa: valores.activa,
      });
    } catch (info) {
      if (info?.estado === 409) setNombreRepetido(valores.nombre);
      else if (info?.estado === 400) setErrorServidor(info);
    } finally {
      setEnviando(false);
    }
  };

  const mostrarError = (campo) => tocados[campo] && errores[campo];

  const claseCampo = (campo) =>
    `mt-1.5 w-full border bg-onix px-3.5 py-2.5 text-tinta outline-none transition-colors focus:border-oro ${
      mostrarError(campo) ? "border-[#e07a6a]" : "border-oro/30"
    }`;

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4 backdrop-blur-sm"
      onMouseDown={(e) => e.target === e.currentTarget && onCerrar()}
    >
      <div
        ref={dialogo}
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-modal-mesa"
        className="tema-oscuro w-full max-w-lg border border-oro/40 p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="titulo-modal-mesa" className="text-4xl">
            {editando ? "Editar mesa" : "Nueva mesa"}
          </h2>
          <button
            type="button"
            onClick={onCerrar}
            className="grid size-10 place-items-center border border-oro/30 text-oro-oscuro hover:border-oro"
            aria-label="Cerrar"
          >
            <i className="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </div>

        {errorServidor && (
          <div role="alert" className="mt-5 border border-[#e07a6a]/60 bg-[#e07a6a]/10 p-3 text-sm text-[#f2b8ad]">
            <p>{errorServidor.mensaje}</p>
            {errorServidor.detalles.length > 0 && (
              <ul className="mt-1 list-inside list-disc">
                {errorServidor.detalles.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        <form onSubmit={enviar} noValidate className="mt-6 grid gap-5">
          <div>
            <label htmlFor="mesa-nombre" className="text-xs tracking-[0.2em] text-oro uppercase">
              Nombre
            </label>
            <input
              ref={primerCampo}
              id="mesa-nombre"
              name="nombre"
              value={valores.nombre}
              onChange={cambiar}
              onBlur={salir}
              maxLength={NOMBRE_MAX}
              placeholder="Ej: Mesa 4"
              aria-invalid={Boolean(mostrarError("nombre"))}
              aria-describedby="error-nombre"
              className={claseCampo("nombre")}
            />
            <p id="error-nombre" className="mt-1 min-h-5 text-sm text-[#f2b8ad]">
              {mostrarError("nombre")}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="mesa-zona" className="text-xs tracking-[0.2em] text-oro uppercase">
                Zona
              </label>
              <select
                id="mesa-zona"
                name="zona"
                value={valores.zona}
                onChange={cambiar}
                onBlur={salir}
                aria-invalid={Boolean(mostrarError("zona"))}
                aria-describedby="error-zona"
                className={claseCampo("zona")}
              >
                <option value="">Elegí una zona</option>
                {ZONAS.map((z) => (
                  <option key={z.valor} value={z.valor}>
                    {z.texto}
                  </option>
                ))}
              </select>
              <p id="error-zona" className="mt-1 min-h-5 text-sm text-[#f2b8ad]">
                {mostrarError("zona")}
              </p>
            </div>

            <div>
              <label htmlFor="mesa-capacidad" className="text-xs tracking-[0.2em] text-oro uppercase">
                Capacidad
              </label>
              <input
                id="mesa-capacidad"
                name="capacidad"
                type="number"
                inputMode="numeric"
                min={CAPACIDAD_MIN}
                max={CAPACIDAD_MAX}
                step="1"
                value={valores.capacidad}
                onChange={cambiar}
                onBlur={salir}
                placeholder={`${CAPACIDAD_MIN} a ${CAPACIDAD_MAX}`}
                aria-invalid={Boolean(mostrarError("capacidad"))}
                aria-describedby="error-capacidad"
                className={claseCampo("capacidad")}
              />
              <p id="error-capacidad" className="mt-1 min-h-5 text-sm text-[#f2b8ad]">
                {mostrarError("capacidad")}
              </p>
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              name="activa"
              checked={valores.activa}
              onChange={cambiar}
              className="size-5 accent-[#a8843a]"
            />
            <span>Mesa activa (se puede reservar)</span>
          </label>

          <div className="mt-2 flex flex-wrap justify-end gap-3">
            <button type="button" onClick={onCerrar} className="btn">
              Cancelar
            </button>
            <button
              type="submit"
              disabled={hayErrores || enviando}
              className="btn btn-solido disabled:cursor-not-allowed disabled:opacity-40"
            >
              {enviando ? "Guardando…" : "Guardar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalMesa;
