import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { obtenerPlanoMesas } from "../../service/mesasService";
import { analizarError } from "../../utils/errores";
import { textoZona } from "../../data/mesas";

const SUAVE = [0.2, 0.8, 0.2, 1];

// Dónde va cada zona en el plano (en celular se apilan una debajo de la otra).
const ZONAS_PLANO = [
  {
    valor: "ventanal",
    icono: "fa-solid fa-border-all",
    detalle: "Junto a los ventanales",
    lugar: "md:col-start-1 md:row-start-1",
    decoracion: "border-t-4 border-double border-t-oro/50",
  },
  {
    valor: "salon",
    icono: "fa-solid fa-utensils",
    detalle: "Corazón del restaurante",
    lugar: "md:col-start-1 md:row-start-2",
    decoracion: "",
  },
  {
    valor: "patio",
    icono: "fa-solid fa-leaf",
    detalle: "Al aire libre",
    lugar: "md:col-start-2 md:row-span-2 md:row-start-1",
    decoracion: "bg-salvia/10 border-salvia/40",
  },
];

const personas = (n) => `${n} ${n === 1 ? "persona" : "personas"}`;

// Forma de la mesa según su capacidad: redonda (hasta 2), cuadrada (hasta 4) o larga.
const forma = (capacidad) => {
  if (capacidad <= 2) return "size-14 rounded-full";
  if (capacidad <= 4) return "size-16 rounded-lg";
  return "h-16 w-24 rounded-xl";
};

const textoEstado = (mesa, comensales) => {
  if (mesa.estado === "ocupada") return "ocupada";
  if (mesa.estado === "chica") return `para hasta ${personas(mesa.capacidad)}, no entran ${comensales}`;
  return "disponible";
};

// Fila de sillas alrededor de la mesa (puntitos).
const Sillas = ({ cantidad, clase }) => (
  <span aria-hidden="true" className="flex h-2 justify-center gap-1.5">
    {Array.from({ length: cantidad }, (_, i) => (
      <span key={i} className={`size-2 rounded-full transition-colors ${clase}`} />
    ))}
  </span>
);

const Mesa = ({ mesa, elegida, comensales, onElegir, indice }) => {
  const disponible = mesa.estado === "disponible";
  const arriba = Math.ceil(mesa.capacidad / 2);
  const abajo = Math.floor(mesa.capacidad / 2);

  let cuerpo = "border-2 border-oro/60 bg-card text-tinta group-hover:bg-oro/15";
  let silla = "bg-oro/50";
  if (elegida) {
    cuerpo = "border-2 border-oro bg-oro text-sobre-oro shadow-[0_10px_24px_-10px_rgba(168,132,58,0.9)]";
    silla = "bg-oro";
  } else if (mesa.estado === "ocupada") {
    cuerpo =
      "border-2 border-niebla/50 text-suave bg-[repeating-linear-gradient(135deg,rgba(163,156,142,0.25)_0_6px,transparent_6px_12px)]";
    silla = "bg-niebla/50";
  } else if (mesa.estado === "chica") {
    cuerpo = "border-2 border-dashed border-niebla/60 bg-transparent text-suave";
    silla = "bg-niebla/40";
  }

  return (
    <motion.li
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, delay: indice * 0.04, ease: SUAVE }}
    >
      <button
        type="button"
        disabled={!disponible}
        aria-pressed={elegida}
        aria-label={`Mesa ${mesa.nombre}, ${textoZona(mesa.zona)}, ${personas(mesa.capacidad)}, ${textoEstado(mesa, comensales)}`}
        title={disponible ? `Mesa ${mesa.nombre} · ${personas(mesa.capacidad)}` : `Mesa ${mesa.nombre} · ${textoEstado(mesa, comensales)}`}
        onClick={() => onElegir(elegida ? null : mesa._id)}
        className="group flex flex-col items-center gap-1.5 rounded-xl p-2 transition-transform duration-300 enabled:cursor-pointer enabled:hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oro disabled:cursor-not-allowed"
      >
        <Sillas cantidad={arriba} clase={silla} />
        <motion.span
          animate={{ scale: elegida ? 1.08 : 1 }}
          transition={{ type: "spring", stiffness: 320, damping: 16 }}
          className={`relative grid place-items-center transition-colors duration-300 ${forma(mesa.capacidad)} ${cuerpo}`}
        >
          <span className="font-display text-lg leading-none font-semibold">{mesa.nombre}</span>
          <AnimatePresence>
            {elegida && (
              <motion.span
                key="ok"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                aria-hidden="true"
                className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-tinta text-oro-claro"
              >
                <i className="fa-solid fa-check text-[10px] leading-none"></i>
              </motion.span>
            )}
          </AnimatePresence>
        </motion.span>
        <Sillas cantidad={abajo} clase={silla} />
        <span aria-hidden="true" className="text-[11px] tracking-wide text-suave">
          {mesa.estado === "ocupada" ? "Ocupada" : <><i className="fa-solid fa-user mr-1 text-[9px]"></i>{mesa.capacidad}</>}
        </span>
      </button>
    </motion.li>
  );
};

const Leyenda = () => (
  <ul aria-label="Referencias del plano" className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-suave">
    <li className="flex items-center gap-2">
      <span aria-hidden="true" className="size-3.5 rounded border-2 border-oro/60 bg-card" /> Disponible
    </li>
    <li className="flex items-center gap-2">
      <span aria-hidden="true" className="size-3.5 rounded bg-oro" /> Tu elección
    </li>
    <li className="flex items-center gap-2">
      <span
        aria-hidden="true"
        className="size-3.5 rounded border-2 border-niebla/50 bg-[repeating-linear-gradient(135deg,rgba(163,156,142,0.45)_0_3px,transparent_3px_6px)]"
      />
      Ocupada
    </li>
    <li className="flex items-center gap-2">
      <span aria-hidden="true" className="size-3.5 rounded border-2 border-dashed border-niebla/60" /> Chica para tu grupo
    </li>
  </ul>
);

// Plano del salón para elegir mesa en la página de Reservas.
// Uso: <PlanoMesas fecha="2026-12-20" horario="21:30" comensales={4} valor={mesa} onCambiar={setMesa} />
// "valor" es el _id de la mesa elegida o null (sin preferencia: el restaurante asigna una).
// Ese valor se manda como "mesa" en el POST /api/reservas (es opcional).
const PlanoMesas = ({
  fecha,
  horario,
  comensales,
  valor = null,
  onCambiar,
  bloqueado = false,
}) => {
  const listo = Boolean(fecha && horario && comensales);
  const [intento, setIntento] = useState(0);
  const consulta = listo ? `${fecha}|${horario}|${comensales}|${intento}` : null;
  const [resultado, setResultado] = useState({ consulta: null, mesas: [], error: null });
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    if (!consulta) return;
    let vigente = true;
    obtenerPlanoMesas({ fecha, horario, comensales })
      .then((mesas) => {
        if (!vigente) return;
        setResultado({ consulta, mesas, error: null });
        // Si la mesa elegida ya no se puede usar en este turno, se quita la elección.
        if (!bloqueado && valor && !mesas.some((m) => m._id === valor && m.estado === "disponible")) {
        onCambiar(null);
        setAviso("La mesa que habías elegido no está disponible para este turno. Elegí otra.");
        } else {
        setAviso("");
  }
      })
      .catch((e) => {
        if (vigente) setResultado({ consulta, mesas: [], error: e.info ?? analizarError(e) });
      });
    return () => {
      vigente = false;
    };
  }, [consulta]); // eslint-disable-line react-hooks/exhaustive-deps

  const cargando = listo && resultado.consulta !== consulta;
  const { mesas, error } = resultado;
  const elegida = mesas.find((m) => m._id === valor);
  const libres = mesas.filter((m) => m.estado === "disponible").length;

  // Avisa el _id elegido (o null) y, como segundo dato, la mesa completa (nombre, zona, capacidad).
  const elegir = (id) => {
    setAviso("");
    onCambiar(id, mesas.find((m) => m._id === id) ?? null);
  };

  return (
    <MotionConfig reducedMotion="user">
      <fieldset className="border border-oro/30 bg-card/70 p-5 sm:p-7">
        <legend className="px-2 text-[11px] tracking-[0.3em] text-oro uppercase">Elegí tu mesa (opcional)</legend>

        {!listo && (
          <p className="flex items-center gap-3 text-suave">
            <i className="fa-regular fa-map text-xl text-oro" aria-hidden="true"></i>
            Elegí fecha, horario y cantidad de personas para ver el plano del salón.
          </p>
        )}

        {cargando && (
          <p role="status" className="text-suave">
            <i className="fa-solid fa-spinner fa-spin mr-2" aria-hidden="true"></i> Cargando el plano…
          </p>
        )}

        {listo && !cargando && error && (
          <div role="alert" className="flex flex-wrap items-center gap-4 border border-vino/40 bg-vino/5 p-4">
            <p className="flex-1">
              {error.mensaje}. {error.accion}
            </p>
            <button type="button" onClick={() => setIntento((n) => n + 1)} className="btn">
              <i className="fa-solid fa-rotate-right" aria-hidden="true"></i> Reintentar
            </button>
          </div>
        )}

        {listo && !cargando && !error && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-suave">
                {libres > 0
                  ? `${libres} ${libres === 1 ? "mesa disponible" : "mesas disponibles"} para ${personas(comensales)}.`
                  : "No quedan mesas libres para tu grupo en este turno. Probá con otro horario."}
              </p>
              <button
                type="button"
                aria-pressed={valor === null}
                onClick={() => elegir(null)}
                className={`flex items-center gap-2 border px-4 py-2 text-xs tracking-[0.15em] uppercase transition-colors ${
                  valor === null ? "border-oro bg-oro/15 text-tinta" : "border-oro/40 text-suave hover:border-oro hover:text-tinta"
                }`}
              >
                <i className={valor === null ? "fa-solid fa-circle-check text-oro" : "fa-regular fa-circle"} aria-hidden="true"></i>
                Sin preferencia
              </button>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-[1fr_15rem] md:grid-rows-[auto_1fr]">
              {ZONAS_PLANO.map((zona) => {
                const deZona = mesas.filter((m) => m.zona === zona.valor);
                return (
                  <section
                    key={zona.valor}
                    aria-label={`Zona ${textoZona(zona.valor)}`}
                    className={`relative rounded-lg border border-oro/25 p-4 ${zona.lugar} ${zona.decoracion}`}
                  >
                    <header className="flex items-baseline gap-2">
                      <i className={`${zona.icono} text-sm text-oro`} aria-hidden="true"></i>
                      <h3 className="font-display text-xl">{textoZona(zona.valor)}</h3>
                      <span className="text-xs text-suave">· {zona.detalle}</span>
                    </header>
                    {deZona.length ? (
                      <ul className="mt-3 flex flex-wrap justify-center gap-x-3 gap-y-2 md:justify-start">
                        {deZona.map((mesa, i) => (
                          <Mesa
                            key={mesa._id}
                            mesa={mesa}
                            indice={i}
                            comensales={comensales}
                            elegida={mesa._id === valor}
                            onElegir={elegir}
                          />
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-3 text-sm text-suave">Sin mesas en esta zona.</p>
                    )}
                  </section>
                );
              })}
            </div>

            <p aria-hidden="true" className="mt-3 text-center text-[11px] tracking-[0.3em] text-suave uppercase">
              <i className="fa-solid fa-door-open mr-2 text-oro"></i>Entrada
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-oro/20 pt-4">
              <Leyenda />
            </div>
          </>
        )}

        <p aria-live="polite" className="mt-4 text-sm">
          {aviso && <span className="text-vino">{aviso}</span>}
          {!aviso && elegida && (
            <span className="text-tinta">
              <i className="fa-solid fa-chair mr-2 text-oro" aria-hidden="true"></i>
              Elegiste la mesa <strong>{elegida.nombre}</strong> · {textoZona(elegida.zona)} · {personas(elegida.capacidad)}.
            </span>
          )}
        </p>
      </fieldset>
    </MotionConfig>
  );
};

export default PlanoMesas;
