import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// React Router no vuelve arriba al cambiar de página: si estabas abajo de todo
// y tocabas un link del footer, la página nueva aparecía scrolleada.
// Este componente sube al inicio en cada cambio de ruta (salvo que el link tenga un #ancla).
const ScrollArriba = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
};

export default ScrollArriba;
