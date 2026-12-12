import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Encabezado from "../common/encabezado";
import { Estrellas } from "../resenas/estrellas";
import { obtenerResenas, obtenerResumenResenas } from "../../service/resenasService";
import { analizarError } from "../../utils/errores";
import { RUTAS } from "../../routes/rutas";

const POR_PAGINA = 6;
const SUAVE = [0.2, 0.8, 0.2, 1];

const fechaLarga = (iso) =>
  new Date(iso).toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric" });

// Barra con la cantidad de reseñas de un nivel de estrellas.
const Barra = ({ estrellas, cantidad, total, indice }) => {
  const porcentaje = total ? Math.round((cantidad / total) * 100) : 0;
  return (
    <li className="grid grid-cols-[3.5rem_1fr_2.5rem] items-center gap-3 text-sm">
      <span className="flex items-center gap-1.5 text-tinta">
        {estrellas} <i className="fa-solid fa-star text-xs text-oro" aria-hidden="true"></i>
        <span className="sr-only">{estrellas === 1 ? "estrella" : "estrellas"}:</span>
      </span>
      <span className="h-2.5 overflow-hidden rounded-full bg-oro/15" aria-hidden="true">
        <motion.span
          className="block h-full rounded-full bg-linear-to-r from-oro to-oro-claro"
          initial={{ width: 0 }}
          whileInView={{ width: `${porcentaje}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.15 + indice * 0.08, ease: SUAVE }}
        />
      </span>
      <span className="text-right text-suave tabular-nums">
        {cantidad}
        <span className="sr-only"> {cantidad === 1 ? "reseña" : "reseñas"}</span>
      </span>
    </li>
  );
};

const TarjetaResena = ({ resena, indice }) => (
  <motion.li
    layout
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.7, delay: (indice % POR_PAGINA) * 0.08, ease: SUAVE }}
    className="flex flex-col border border-oro/30 bg-card p-6 shadow-[0_14px_34px_-26px_rgba(15,20,18,0.6)]"
  >
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="font-display text-2xl leading-tight">{resena.nombre}</p>
        <time dateTime={resena.fecha} className="text-xs tracking-[0.12em] text-suave uppercase">
          {fechaLarga(resena.fecha)}
        </time>
      </div>
      <Estrellas valor={resena.estrellas} tamano="text-sm" className="mt-1.5 shrink-0" />
    </div>
    <i className="fa-solid fa-quote-left mt-4 text-xl text-oro/40" aria-hidden="true"></i>
    <p className="mt-1 text-suave">{resena.comentario}</p>
  </motion.li>
);

// Sección "Lo que dicen nuestros comensales" de la página principal.
const Resenas = () => {
  const [resumen, setResumen] = useState(null);
  const [resenas, setResenas] = useState([]);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [cargando, setCargando] = useState(true);
  const [cargandoMas, setCargandoMas] = useState(false);
  const [error, setError] = useState(null);

  // Pide el resumen y la primera página. Se usa al entrar y al reintentar.
  const pedir = () =>
    Promise.all([obtenerResumenResenas(), obtenerResenas({ pagina: 1, limite: POR_PAGINA })])
      .then(([datosResumen, datosLista]) => {
        setResumen(datosResumen);
        setResenas(datosLista.resenas);
        setPagina(1);
        setTotalPaginas(datosLista.totalPaginas);
      })
      .catch((e) => setError(analizarError(e)))
      .finally(() => setCargando(false));

  useEffect(() => {
    pedir();
  }, []);

  const reintentar = () => {
    setCargando(true);
    setError(null);
    pedir();
  };

  const verMas = async () => {
    setCargandoMas(true);
    try {
      const datos = await obtenerResenas({ pagina: pagina + 1, limite: POR_PAGINA });
      setResenas((actuales) => [...actuales, ...datos.resenas]);
      setPagina(datos.pagina);
      setTotalPaginas(datos.totalPaginas);
    } catch (e) {
      setError(analizarError(e));
    } finally {
      setCargandoMas(false);
    }
  };

  const vacio = !cargando && !error && resumen?.total === 0;

  return (
    <section id="resenas" aria-label="Reseñas de nuestros comensales" className="relative isolate scroll-mt-19 overflow-hidden px-4 py-19 lg:py-26">
      <span aria-hidden="true" className="absolute -top-20 -right-24 -z-10 size-[380px] rounded-full bg-oro/15 blur-3xl" />
      <span aria-hidden="true" className="absolute -bottom-24 -left-24 -z-10 size-[340px] rounded-full bg-vino/10 blur-3xl" />

      <div className="mx-auto max-w-6xl">
        <Encabezado
          etiqueta="Reseñas"
          titulo="Lo que dicen"
          destacado="nuestros comensales."
        />

        {cargando && (
          <p role="status" className="mt-12 text-suave">
            <i className="fa-solid fa-spinner fa-spin mr-2" aria-hidden="true"></i> Cargando reseñas…
          </p>
        )}

        {error && !cargando && (
          <div role="alert" className="mt-12 flex flex-wrap items-center gap-4 border border-vino/40 bg-vino/5 p-5">
            <p className="flex-1">
              {error.mensaje}. {error.accion}
            </p>
            <button type="button" onClick={reintentar} className="btn">
              <i className="fa-solid fa-rotate-right" aria-hidden="true"></i> Reintentar
            </button>
          </div>
        )}

        {vacio && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: SUAVE }}
            className="mt-12 flex flex-col items-center border border-dashed border-oro/50 bg-card/60 px-6 py-14 text-center"
          >
            <Estrellas valor={0} tamano="text-3xl" />
            <p className="mt-5 font-display text-3xl">Sé el primero en opinar después de tu visita</p>
            <p className="mt-2 max-w-[46ch] text-suave">
              Cuando vengas a cenar, vas a poder dejar tu reseña desde “Mis reservas”.
            </p>
            <Link to={RUTAS.RESERVAS} className="btn btn-solido mt-7">
              Reservar mesa
            </Link>
          </motion.div>
        )}

        {!cargando && !error && resumen?.total > 0 && (
          <>
            <div className="mt-12 grid gap-10 border border-oro/30 bg-card/70 p-7 backdrop-blur-sm md:grid-cols-[auto_1fr] md:gap-14 md:p-9">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 120, damping: 14 }}
                className="flex flex-col items-center justify-center text-center md:border-r md:border-oro/25 md:pr-14"
              >
                <p className="font-display text-7xl leading-none text-vino">
                  {String(resumen.promedio.toFixed(1)).replace(".", ",")}
                </p>
                <Estrellas valor={Math.round(resumen.promedio * 2) / 2} tamano="text-xl" className="mt-3" />
                <p className="mt-2 text-sm text-suave">
                  {resumen.total} {resumen.total === 1 ? "opinión" : "opiniones"}
                </p>
              </motion.div>

              <ul aria-label="Cantidad de reseñas por estrellas" className="grid content-center gap-2.5">
                {[5, 4, 3, 2, 1].map((n, i) => (
                  <Barra key={n} estrellas={n} cantidad={resumen.porEstrellas[n] ?? 0} total={resumen.total} indice={i} />
                ))}
              </ul>
            </div>

            <ul aria-label="Opiniones de los comensales" className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {resenas.map((resena, i) => (
                <TarjetaResena key={resena._id} resena={resena} indice={i} />
              ))}
            </ul>

            {pagina < totalPaginas && (
              <div className="mt-10 text-center">
                <button type="button" onClick={verMas} disabled={cargandoMas} className="btn disabled:opacity-60">
                  {cargandoMas ? (
                    <>
                      <i className="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Cargando…
                    </>
                  ) : (
                    "Ver más"
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default Resenas;
