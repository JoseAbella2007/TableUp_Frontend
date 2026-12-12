import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  MotionConfig,
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import Encabezado from "../common/encabezado";
import { Estrellas } from "../resenas/estrellas";
import { obtenerResenas, obtenerResumenResenas } from "../../service/resenasService";
import { analizarError } from "../../utils/errores";
import { RUTAS } from "../../routes/rutas";

const POR_PAGINA = 6;
const SUAVE = [0.2, 0.8, 0.2, 1];

const fechaLarga = (iso) =>
  new Date(iso).toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric" });

// Número del promedio que sube de 0 hasta el valor cuando aparece en pantalla.
const Contador = ({ valor }) => {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true, amount: 0.6 });
  const numero = useMotionValue(0);
  const texto = useTransform(numero, (v) => v.toFixed(1).replace(".", ","));

  useEffect(() => {
    if (!visible) return;
    const animacion = animate(numero, valor, { duration: 1.6, ease: SUAVE });
    return () => animacion.stop();
  }, [visible, valor, numero]);

  return (
    <p ref={ref} className="font-display text-7xl leading-none text-vino tabular-nums">
      <motion.span aria-hidden="true">{texto}</motion.span>
      <span className="sr-only">{valor.toFixed(1).replace(".", ",")} de promedio</span>
    </p>
  );
};

// Estrellas del promedio que aparecen una por una con un pequeño giro.
const EstrellasAnimadas = ({ valor }) => (
  <span
    role="img"
    aria-label={`${String(valor).replace(".", ",")} de 5 estrellas`}
    className="mt-3 inline-flex gap-1 text-xl text-oro"
  >
    {[1, 2, 3, 4, 5].map((n) => {
      const icono =
        valor >= n ? "fa-solid fa-star" : valor >= n - 0.5 ? "fa-solid fa-star-half-stroke" : "fa-regular fa-star";
      return (
        <motion.i
          key={n}
          className={icono}
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0, rotate: -90 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 260, damping: 13, delay: 0.3 + n * 0.12 }}
        />
      );
    })}
  </span>
);

// Cinta que pasa sola con frases de las reseñas. Se frena al pasar el mouse.
// Es decorativa (las mismas reseñas están en las tarjetas), por eso aria-hidden.
const Cinta = ({ resenas }) => {
  const x = useMotionValue(0);
  const pista = useRef(null);
  const enPausa = useRef(false);
  const reducir = useReducedMotion();

  useAnimationFrame((_, delta) => {
    if (reducir || enPausa.current || !pista.current) return;
    const mitad = pista.current.scrollWidth / 2;
    let siguiente = x.get() - delta * 0.045;
    if (siguiente <= -mitad) siguiente += mitad;
    x.set(siguiente);
  });

  const items = [...resenas, ...resenas];

  return (
    <div
      aria-hidden="true"
      onMouseEnter={() => (enPausa.current = true)}
      onMouseLeave={() => (enPausa.current = false)}
      className="relative mt-8 overflow-hidden border-y border-oro/25 py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
    >
      <motion.div ref={pista} style={{ x }} className="flex w-max gap-10">
        {items.map((r, i) => (
          <span key={`${r._id}-${i}`} className="flex items-center gap-3 whitespace-nowrap">
            <i className="fa-solid fa-star text-xs text-oro"></i>
            <span className="font-display text-xl italic text-tinta">
              “{r.comentario.length > 60 ? `${r.comentario.slice(0, 57).trimEnd()}…` : r.comentario}”
            </span>
            <span className="text-xs tracking-[0.2em] text-suave uppercase">{r.nombre}</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};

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
          className="relative block h-full overflow-hidden rounded-full bg-linear-to-r from-oro to-oro-claro"
          initial={{ width: 0 }}
          whileInView={{ width: `${porcentaje}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.15 + indice * 0.08, ease: SUAVE }}
        >
          {/* Brillo que recorre la barra cada tanto */}
          <motion.span
            className="absolute inset-y-0 w-1/3 bg-linear-to-r from-transparent via-white/60 to-transparent"
            initial={{ left: "-40%" }}
            animate={{ left: "140%" }}
            transition={{
              duration: 1.4,
              delay: 1.4 + indice * 0.15,
              repeat: Infinity,
              repeatDelay: 4,
              ease: "easeInOut",
            }}
          />
        </motion.span>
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
    initial={{ opacity: 0, y: 40, rotate: indice % 2 ? 1.5 : -1.5, filter: "blur(6px)" }}
    whileInView={{ opacity: 1, y: 0, rotate: 0, filter: "blur(0px)" }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.8, delay: (indice % POR_PAGINA) * 0.1, ease: SUAVE }}
    className="group relative flex flex-col overflow-hidden border border-oro/30 bg-card p-6 shadow-[0_14px_34px_-26px_rgba(15,20,18,0.6)] transition-[translate,border-color,box-shadow] duration-500 hover:-translate-y-2 hover:border-oro/70 hover:shadow-[0_26px_50px_-28px_rgba(15,20,18,0.75)]"
  >
    {/* Línea dorada que crece al pasar el mouse */}
    <span
      aria-hidden="true"
      className="absolute bottom-0 left-0 h-0.5 w-0 bg-linear-to-r from-oro to-oro-claro transition-[width] duration-500 group-hover:w-full"
    />
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="font-display text-2xl leading-tight">{resena.nombre}</p>
        <time dateTime={resena.fecha} className="text-xs tracking-[0.12em] text-suave uppercase">
          {fechaLarga(resena.fecha)}
        </time>
      </div>
      <Estrellas valor={resena.estrellas} tamano="text-sm" className="mt-1.5 shrink-0" />
    </div>
    <i
      className="fa-solid fa-quote-left mt-4 origin-bottom-left text-xl text-oro/40 transition duration-500 group-hover:-rotate-12 group-hover:scale-125 group-hover:text-oro"
      aria-hidden="true"
    ></i>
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
    <MotionConfig reducedMotion="user">
      <section
        id="resenas"
        aria-label="Reseñas de nuestros comensales"
        className="relative isolate scroll-mt-19 overflow-hidden px-4 py-19 lg:py-26"
      >
        <motion.span
          aria-hidden="true"
          className="absolute -top-20 -right-24 -z-10 size-[380px] rounded-full bg-oro/15 blur-3xl"
          animate={{ x: [0, -60, 0], y: [0, 40, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.span
          aria-hidden="true"
          className="absolute -bottom-24 -left-24 -z-10 size-[340px] rounded-full bg-vino/10 blur-3xl"
          animate={{ x: [0, 70, 0], y: [0, -40, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="mx-auto max-w-6xl">
          <Encabezado etiqueta="Reseñas" titulo="Lo que dicen" destacado="nuestros comensales." />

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
                  <Contador valor={resumen.promedio} />
                  <EstrellasAnimadas valor={Math.round(resumen.promedio * 2) / 2} />
                  <p className="mt-2 text-sm text-suave">
                    {resumen.total} {resumen.total === 1 ? "opinión" : "opiniones"}
                  </p>
                </motion.div>

                <ul aria-label="Cantidad de reseñas por estrellas" className="grid content-center gap-2.5">
                  {[5, 4, 3, 2, 1].map((n, i) => (
                    <Barra
                      key={n}
                      estrellas={n}
                      cantidad={resumen.porEstrellas[n] ?? 0}
                      total={resumen.total}
                      indice={i}
                    />
                  ))}
                </ul>
              </div>

              {resenas.length >= 3 && <Cinta resenas={resenas.slice(0, POR_PAGINA)} />}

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
    </MotionConfig>
  );
};

export default Resenas;
