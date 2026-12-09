import BadgeEstado from "./badge-estado";
import { textoZona } from "../../data/mesas";

// Botones de acción de una mesa. Tienen texto visible (y aria-label con el nombre
// de la mesa) para que se entiendan con lector de pantalla y se usen con el teclado.
const Acciones = ({ mesa, ocupada, onEditar, onCambiarEstado, onEliminar }) => {
  const boton =
    "inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs tracking-[0.12em] uppercase transition-colors disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => onEditar(mesa)}
        disabled={ocupada}
        aria-label={`Editar ${mesa.nombre}`}
        className={`${boton} border-oro/40 text-oro-oscuro hover:border-oro hover:bg-oro/10`}
      >
        <i className="fa-solid fa-pen" aria-hidden="true"></i> Editar
      </button>
      <button
        type="button"
        onClick={() => onCambiarEstado(mesa)}
        disabled={ocupada}
        aria-label={`${mesa.activa ? "Desactivar" : "Activar"} ${mesa.nombre}`}
        className={`${boton} border-niebla/40 text-tinta hover:border-tinta hover:bg-white/5`}
      >
        <i className={`fa-solid ${mesa.activa ? "fa-toggle-off" : "fa-toggle-on"}`} aria-hidden="true"></i>
        {mesa.activa ? "Desactivar" : "Activar"}
      </button>
      <button
        type="button"
        onClick={() => onEliminar(mesa)}
        disabled={ocupada}
        aria-label={`Eliminar ${mesa.nombre}`}
        className={`${boton} border-[#e07a6a]/50 text-[#f2b8ad] hover:border-[#e07a6a] hover:bg-[#e07a6a]/10`}
      >
        <i className="fa-solid fa-trash" aria-hidden="true"></i> Eliminar
      </button>
    </div>
  );
};

// En compu: tabla. En celular: una tarjeta por mesa.
const TablaMesas = ({ mesas, procesandoId, ...acciones }) => {
  return (
    <>
      <div className="hidden overflow-x-auto border border-oro/30 md:block">
        <table className="w-full text-left">
          <caption className="sr-only">Mesas del salón</caption>
          <thead className="bg-onix-claro text-[11px] tracking-[0.25em] text-oro uppercase">
            <tr>
              <th scope="col" className="px-5 py-4 font-normal">Mesa</th>
              <th scope="col" className="px-5 py-4 font-normal">Zona</th>
              <th scope="col" className="px-5 py-4 font-normal">Capacidad</th>
              <th scope="col" className="px-5 py-4 font-normal">Estado</th>
              <th scope="col" className="px-5 py-4 font-normal">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {mesas.map((mesa) => (
              <tr key={mesa._id} className="border-t border-oro/20 transition-colors hover:bg-white/[0.03]">
                <td className="px-5 py-4 font-display text-xl">{mesa.nombre}</td>
                <td className="px-5 py-4 text-suave">{textoZona(mesa.zona)}</td>
                <td className="px-5 py-4 text-suave">
                  {mesa.capacidad} {mesa.capacidad === 1 ? "persona" : "personas"}
                </td>
                <td className="px-5 py-4">
                  <BadgeEstado activa={mesa.activa} />
                </td>
                <td className="px-5 py-4">
                  <Acciones mesa={mesa} ocupada={procesandoId === mesa._id} {...acciones} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="grid gap-4 md:hidden">
        {mesas.map((mesa) => (
          <li key={mesa._id} className="border border-oro/30 bg-onix-claro p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-2xl">{mesa.nombre}</h3>
                <p className="mt-1 text-sm text-suave">
                  {textoZona(mesa.zona)} · {mesa.capacidad} {mesa.capacidad === 1 ? "persona" : "personas"}
                </p>
              </div>
              <BadgeEstado activa={mesa.activa} />
            </div>
            <div className="mt-4">
              <Acciones mesa={mesa} ocupada={procesandoId === mesa._id} {...acciones} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
};

export default TablaMesas;
