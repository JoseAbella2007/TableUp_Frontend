// Logo de Ónix: un rombo dentro de otro, con la mesa (línea) y el plato (punto).
const Logo = ({ className = "h-8 w-8" }) => {
  return (
    <svg viewBox="0 0 64 64" fill="none" strokeWidth="2" className={className} aria-hidden="true">
      <path d="M32 3 L61 32 L32 61 L3 32 Z" className="stroke-oro" />
      <path d="M32 15 L49 32 L32 49 L15 32 Z" className="stroke-oro-oscuro" />
      <path d="M19 32 H45" className="stroke-oro" />
      <circle cx="32" cy="23" r="1.8" className="fill-oro-oscuro" />
    </svg>
  );
};

export default Logo;