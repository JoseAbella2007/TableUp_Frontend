import { useEffect, useState } from "react";

const HORARIOS_SEMANA = ["20:00", "21:30"];
const HORARIOS_DOMINGO = ["12:30", "14:00"];

const obtenerHorarios = (fecha) => {
  if (!fecha) return [];

  const partes = fecha.split("-").map(Number);

  if (partes.length !== 3 || partes.some(Number.isNaN)) {
    return [];
  }

  const [anio, mes, dia] = partes;
  const fechaUTC = new Date(Date.UTC(anio, mes - 1, dia));

  if (
    fechaUTC.getUTCFullYear() !== anio ||
    fechaUTC.getUTCMonth() !== mes - 1 ||
    fechaUTC.getUTCDate() !== dia
  ) {
    return [];
  }

  const diaSemana = fechaUTC.getUTCDay();

  if (diaSemana === 1) return [];
  if (diaSemana === 0) return HORARIOS_DOMINGO;

  return HORARIOS_SEMANA;
};

const fechaArgentina = () => {
  const partes = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Argentina/Buenos_Aires",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const obtener = (tipo) =>
    partes.find((parte) => parte.type === tipo)?.value;

  return `${obtener("year")}-${obtener("month")}-${obtener("day")}`;
};

const ModalReserva = ({ reserva, onGuardar, onCerrar }) => {
  const [formulario, setFormulario] = useState({
    fecha: String(reserva.fecha).slice(0, 10),
    horario: reserva.horario,
    comensales: reserva.comensales,
  });

  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");

  const horarios = obtenerHorarios(formulario.fecha);

  const capacidadMesa = Number(reserva.mesa?.capacidad);

  const requiereReasignacion =
    Number.isFinite(capacidadMesa) &&
    capacidadMesa > 0 &&
    Number(formulario.comensales) > capacidadMesa;

  useEffect(() => {
    const manejarEscape = (evento) => {
      if (evento.key === "Escape" && !guardando) {
        onCerrar();
      }
    };

    document.addEventListener("keydown", manejarEscape);

    return () => {
      document.removeEventListener("keydown", manejarEscape);
    };
  }, [guardando, onCerrar]);

  const cambiarCampo = (evento) => {
    const { name, value } = evento.target;

    setError("");

    if (name === "fecha") {
      const nuevosHorarios = obtenerHorarios(value);

      setFormulario((actual) => ({
        ...actual,
        fecha: value,
        horario: nuevosHorarios.includes(actual.horario)
          ? actual.horario
          : nuevosHorarios[0] || "",
      }));

      return;
    }

    setFormulario((actual) => ({
      ...actual,
      [name]: value,
    }));
  };

  const guardar = async (evento) => {
    evento.preventDefault();

    if (guardando) return;

    setError("");

    const comensales = Number(formulario.comensales);

    if (!formulario.fecha || formulario.fecha < fechaArgentina()) {
      setError("Seleccioná una fecha válida que no sea anterior a hoy.");
      return;
    }

    if (!horarios.includes(formulario.horario)) {
      setError("Seleccioná un horario habilitado para ese día.");
      return;
    }

    if (
      !Number.isInteger(comensales) ||
      comensales < 1 ||
      comensales > 12
    ) {
      setError("La cantidad de comensales debe estar entre 1 y 12.");
      return;
    }

    setGuardando(true);

    try {
      await onGuardar({
        fecha: formulario.fecha,
        horario: formulario.horario,
        comensales,
        ...(requiereReasignacion ? { mesa: null } : {}),
      });
    } catch (errorSolicitud) {
      setError(
        errorSolicitud?.response?.data?.mensaje ||
          errorSolicitud?.mensaje ||
          "No se pudo actualizar la reserva. Intentá nuevamente."
      );
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-4"
      role="presentation"
      onMouseDown={(evento) => {
        if (evento.target === evento.currentTarget && !guardando) {
          onCerrar();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-modal-reserva"
        className="my-auto w-full max-w-lg border border-oro/40 bg-onix-claro p-6 shadow-2xl sm:p-8"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-oro">
              Administración
            </p>

            <h2
              id="titulo-modal-reserva"
              className="font-display text-2xl text-white"
            >
              Editar reserva
            </h2>
          </div>

          <button
            type="button"
            onClick={onCerrar}
            disabled={guardando}
            className="text-xl text-suave transition hover:text-oro disabled:opacity-50"
            aria-label="Cerrar ventana"
          >
            <i className="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </div>

        <form onSubmit={guardar} className="space-y-5">
          <div>
            <label
              htmlFor="editar-reserva-fecha"
              className="mb-2 block text-sm text-suave"
            >
              Fecha
            </label>

            <input
              id="editar-reserva-fecha"
              type="date"
              name="fecha"
              value={formulario.fecha}
              min={fechaArgentina()}
              onChange={cambiarCampo}
              required
              disabled={guardando}
              className="w-full border border-oro/30 bg-onix px-4 py-3 text-white outline-none focus:border-oro"
            />
          </div>

          <div>
            <label
              htmlFor="editar-reserva-horario"
              className="mb-2 block text-sm text-suave"
            >
              Horario
            </label>

            <select
              id="editar-reserva-horario"
              name="horario"
              value={formulario.horario}
              onChange={cambiarCampo}
              required
              disabled={guardando || horarios.length === 0}
              className="w-full border border-oro/30 bg-onix px-4 py-3 text-white outline-none focus:border-oro"
            >
              {horarios.length === 0 && (
                <option value="">Restaurante cerrado</option>
              )}

              {horarios.length > 0 &&
                !horarios.includes(formulario.horario) && (
                  <option value="">Seleccionar horario</option>
                )}

              {horarios.map((horario) => (
                <option key={horario} value={horario}>
                  {horario}
                </option>
              ))}
            </select>

            {horarios.length === 0 && (
              <p className="mt-2 text-sm text-amber-400">
                Ónix permanece cerrado los lunes.
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="editar-reserva-comensales"
              className="mb-2 block text-sm text-suave"
            >
              Cantidad de comensales
            </label>

            <input
              id="editar-reserva-comensales"
              type="number"
              name="comensales"
              min="1"
              max="12"
              step="1"
              value={formulario.comensales}
              onChange={cambiarCampo}
              required
              disabled={guardando}
              className="w-full border border-oro/30 bg-onix px-4 py-3 text-white outline-none focus:border-oro"
            />
          </div>

          {requiereReasignacion && (
            <p className="text-sm text-amber-400">
              La mesa actual no tiene capacidad suficiente.
              Se buscará otra mesa disponible al guardar los cambios.
            </p>
          )}

          {error && (
            <div
              role="alert"
              className="border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-300"
            >
              <i
                className="fa-solid fa-circle-exclamation mr-2"
                aria-hidden="true"
              ></i>
              {error}
            </div>
          )}

          <div className="flex flex-wrap justify-end gap-3 border-t border-oro/20 pt-5">
            <button
              type="button"
              onClick={onCerrar}
              disabled={guardando}
              className="border border-oro/40 px-5 py-3 text-oro transition hover:bg-oro/10 disabled:opacity-50"
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={guardando || horarios.length === 0}
              className="btn btn-solido disabled:cursor-not-allowed disabled:opacity-50"
            >
              {guardando ? "Guardando..." : "Guardar cambios"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalReserva;