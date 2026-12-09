// Estado de la mesa: "Activa" en verde, "Inactiva" en gris.
const BadgeEstado = ({ activa }) => {
  return activa ? (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-salvia/60 bg-salvia/20 px-3 py-0.5 text-xs tracking-wide text-[#a7d4b2]">
      <span className="size-1.5 rounded-full bg-[#a7d4b2]" aria-hidden="true"></span>
      Activa
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-niebla/40 bg-white/5 px-3 py-0.5 text-xs tracking-wide text-niebla">
      <span className="size-1.5 rounded-full bg-niebla" aria-hidden="true"></span>
      Inactiva
    </span>
  );
};

export default BadgeEstado;
