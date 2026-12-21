import { Link } from "react-router-dom";
import { RUTAS } from "../../routes/rutas";

const ICONOS = {
  0: "fa-solid fa-wifi",
  404: "fa-regular fa-compass",
  403: "fa-solid fa-lock",
};

const EstadoError = ({ info, onReintentar }) => (
  <div role="alert" className="mt-12 flex flex-col items-start gap-4 border border-[#e07a6a]/50 bg-[#e07a6a]/10 p-6 sm:flex-row">
    <span
      aria-hidden="true"
      className="grid size-12 shrink-0 place-items-center rounded-full bg-vino text-xl text-arena"
    >
      <i className={ICONOS[info.estado] ?? "fa-solid fa-triangle-exclamation"}></i>
    </span>
    <div>
      <p className="font-display text-2xl">{info.titulo}</p>
      <p className="mt-1">{info.mensaje}</p>
      {info.accion && <p className="mt-1 text-suave">{info.accion}</p>}
      <div className="mt-5 flex flex-wrap gap-3">
        {onReintentar && (info.reintentable || info.estado === 404) && (
          <button type="button" onClick={onReintentar} className="btn">
            <i className="fa-solid fa-rotate-right" aria-hidden="true"></i> Reintentar
          </button>
        )}
        <Link to={RUTAS.INICIO} className="btn">
          <i className="fa-solid fa-arrow-left" aria-hidden="true"></i> Volver al inicio
        </Link>
      </div>
    </div>
  </div>
);

export default EstadoError;
