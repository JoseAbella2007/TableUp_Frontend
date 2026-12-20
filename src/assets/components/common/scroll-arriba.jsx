import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollArriba = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
};

export default ScrollArriba;
