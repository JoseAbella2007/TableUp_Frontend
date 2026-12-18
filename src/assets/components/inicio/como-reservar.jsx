import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Encabezado from "../common/encabezado";
import { RUTAS } from "../../routes/rutas";
import { useAuth } from "../../context/AuthContext";

const SUAVE = [0.2, 0.8, 0.2, 1];

// Seña por persona. Dejar en null mientras la seña con Mercado Pago no esté activa en el front;
// cuando esté, poner el monto (por ejemplo 20000) y el paso 3 lo muestra.
const SENA_POR_PERSONA = null;

const formatoPesos = (monto) => `$${monto.toLocaleString("es-AR")}`;

// ---------- Dibujos del dorso de cada tarjeta ----------

// Paso 1: un calendario chiquito con el día elegido.
const DibujoCalendario = () => (
  <div className="w-48 border border-oro-claro/50 bg-onix/60 p-3">
    <p className="mb-2 flex justify-between text-[10px] tracking-[0.2em] text-oro-claro uppercase">
      <span>Diciembre</span>
      <span aria-hidden="true">‹ ›</span>
    </p>
    <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-arena/50">
      {["D", "L", "M", "M", "J", "V", "S"].map((d, i) => (
        <span key={i}>{d}</span>
      ))}
      {Array.from({ length: 21 }, (_, i) => {
        const dia = i + 6; // diciembre 2026: el 6 es domingo
        const elegido = dia === 19;
        const lunes = i % 7 === 1;
        return (
          <span
            key={dia}
            className={`grid aspect-square place-items-center ${
              elegido ? "bg-oro font-bold text-sobre-oro" : lunes ? "text-arena/25 line-through" : "text-arena/80"
            }`}
          >
            {dia}
          </span>
        );
      })}
    </div>
    <p className="mt-2 text-center text-[11px] text-oro-claro">Sáb 19 · 21:30 · 2 personas</p>
  </div>
);

// Paso 2: el plano de mesas en miniatura, con una mesa elegida.
const DibujoPlano = () => {
  const mesa = (clase, elegida = false, ocupada = false) => (
    <span
      className={`grid place-items-center border text-[9px] ${clase} ${
        elegida
          ? "border-oro bg-oro text-sobre-oro"
          : ocupada
            ? "border-arena/20 bg-[repeating-linear-gradient(135deg,rgba(239,232,218,.2)_0_3px,transparent_3px_6px)] text-arena/30"
            : "border-oro-claro/60 text-arena/70"
      }`}
    />
  );
  return (
    <div className="grid w-52 grid-cols-[1fr_4.5rem] gap-2">
      <div className="grid gap-2">
        <div className="border-t-2 border-double border-t-oro-claro/60 bg-onix/50 p-2">
          <p className="mb-1.5 text-[9px] tracking-[0.2em] text-oro-claro uppercase">Ventanal</p>
          <div className="flex gap-1.5">
            {mesa("size-5 rounded-full")}
            {mesa("size-5 rounded-full", false, true)}
            {mesa("size-6 rounded")}
          </div>
        </div>
        <div className="bg-onix/50 p-2">
          <p className="mb-1.5 text-[9px] tracking-[0.2em] text-oro-claro uppercase">Salón</p>
          <div className="flex flex-wrap gap-1.5">
            {mesa("size-6 rounded")}
            {mesa("size-6 rounded", true)}
            {mesa("h-6 w-9 rounded", false, true)}
          </div>
        </div>
      </div>
      <div className="bg-salvia/25 p-2">
        <p className="mb-1.5 text-[9px] tracking-[0.2em] text-oro-claro uppercase">Patio</p>
        <div className="grid gap-1.5">
          {mesa("size-5 rounded-full")}
          {mesa("h-6 w-9 rounded")}
        </div>
      </div>
    </div>
  );
};

// Paso 3: un check grande que se dibuja solo.
const DibujoCheck = ({ visible }) => (
  <div className="grid place-items-center gap-3">
    <svg viewBox="0 0 100 100" className="size-28" aria-hidden="true">
      <motion.circle
        cx="50"
        cy="50"
        r="44"
        fill="none"
        className="stroke-oro-claro"
        strokeWidth="4"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: visible ? 1 : 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
      <motion.path
        d="M30 52 L45 66 L72 36"
        fill="none"
        className="stroke-oro-claro"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: visible ? 1 : 0 }}
        transition={{ duration: 0.45, delay: visible ? 0.45 : 0, ease: "easeOut" }}
      />
    </svg>
    <p className="font-display text-2xl text-arena">¡Reserva confirmada!</p>
  </div>
);

const PASOS = [
  {
    icono: "fa-regular fa-calendar",
    titulo: "Elegí el día y cuántos son",
    texto: "De martes a sábado a la noche y los domingos al mediodía.",
    Dibujo: DibujoCalendario,
  },
  {
    icono: "fa-solid fa-chair",
    titulo: "Elegí tu mesa",
    texto: "En el plano: salón, ventanal o patio. O dejá que la elijamos nosotros.",
    Dibujo: DibujoPlano,
  },
  {
    icono: "fa-regular fa-circle-check",
    titulo: "Confirmá tu reserva",
    texto: SENA_POR_PERSONA
      ? `Se confirma con una seña de ${formatoPesos(SENA_POR_PERSONA)} por persona con Mercado Pago.`
      : "Te llega la confirmación al instante y la ves en Mis reservas.",
    Dibujo: DibujoCheck,
  },
];

// Tarjeta que se da vuelta al pasar el mouse (o al tocarla en el celular) y muestra el dibujo.
const TarjetaPaso = ({ paso, numero, indice }) => {
  const [girada, setGirada] = useState(false);
  const tipoPuntero = useRef("mouse");
  const { Dibujo } = paso;

  // Con mouse gira al pasar por encima; con el dedo o el teclado gira al tocar / apretar Enter.
  const alEntrar = (e) => {
    tipoPuntero.current = e.pointerType;
    if (e.pointerType === "mouse") setGirada(true);
  };
  const alSalir = (e) => {
    if (e.pointerType === "mouse") setGirada(false);
  };
  const alTocar = (e) => {
    const conTeclado = e.detail === 0;
    if (conTeclado || tipoPuntero.current !== "mouse") setGirada((g) => !g);
  };

  return (
    <motion.li
      initial={{ opacity: 0, y: 50, rotateX: -25 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.9, delay: indice * 0.18, ease: SUAVE }}
      className="h-64 [perspective:1200px]"
    >
      <button
        type="button"
        onPointerEnter={alEntrar}
        onPointerDown={(e) => (tipoPuntero.current = e.pointerType)}
        onPointerLeave={alSalir}
        onBlur={() => setGirada(false)}
        onClick={alTocar}
        aria-pressed={girada}
        aria-label={`Paso ${numero}: ${paso.titulo}. ${paso.texto}`}
        className="relative h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-oro"
      >
        <motion.div
          animate={{ rotateY: girada ? 180 : 0 }}
          transition={{ duration: 0.7, ease: SUAVE }}
          className="relative h-full w-full [transform-style:preserve-3d]"
        >
          {/* Frente */}
          <div className="absolute inset-0 flex flex-col border border-salvia/50 bg-onix/45 px-6 pt-7 pb-6 backdrop-blur-sm [backface-visibility:hidden]">
            <span aria-hidden="true" className="font-display text-6xl leading-none text-oro-claro/45">
              {numero}
            </span>
            <i className={`${paso.icono} absolute top-7 right-6 text-xl text-oro-claro`} aria-hidden="true"></i>
            <h3 className="mt-3 font-display text-2xl">{paso.titulo}</h3>
            <p className="mt-1 text-[15px] text-suave">{paso.texto}</p>
            <p aria-hidden="true" className="mt-auto flex items-center gap-2 text-[11px] tracking-[0.2em] text-oro-claro/70 uppercase">
              <i className="fa-solid fa-rotate"></i>
              <span className="pointer-coarse:hidden">Pasá el mouse</span>
              <span className="hidden pointer-coarse:inline">Tocá la tarjeta</span>
            </p>
          </div>

          {/* Dorso: el dibujo del paso */}
          <div
            aria-hidden="true"
            className="absolute inset-0 grid place-items-center border border-oro/60 bg-linear-to-br from-salvia/70 to-onix [backface-visibility:hidden] [transform:rotateY(180deg)]"
          >
            <Dibujo visible={girada} />
          </div>
        </motion.div>
      </button>
    </motion.li>
  );
};

// Cómo reservar en tres pasos, con el recordatorio de que hace falta una cuenta.
const ComoReservar = () => {
  const { estaLogueado, usuario } = useAuth();

  return (
    // Fondo verde: el salvia de la paleta sobre el ónix.
    <section
      id="como-reservar"
      className="tema-oscuro scroll-mt-19 bg-linear-to-br from-salvia/60 via-salvia/25 to-transparent px-4 py-19 lg:py-26"
    >
      <div className="mx-auto max-w-6xl">
        <Encabezado etiqueta="Reservas" titulo="Reservá en" destacado="tres pasos." />

        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {PASOS.map((paso, i) => (
            <TarjetaPaso key={paso.titulo} paso={paso} numero={i + 1} indice={i} />
          ))}
        </ol>

        {/* Recordatorio de cuenta: para reservar hay que iniciar sesión */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, delay: 0.3, ease: SUAVE }}
          className="mt-8 flex flex-wrap items-center justify-between gap-5 border border-oro/50 bg-onix/55 px-6 py-5"
        >
          {estaLogueado ? (
            <>
              <p className="flex items-center gap-3">
                <i className="fa-regular fa-circle-user text-2xl text-oro" aria-hidden="true"></i>
                <span>
                  <strong className="font-display text-xl">Hola, {usuario?.nombre?.split(" ")[0]}.</strong>{" "}
                  <span className="text-suave">Ya podés reservar tu mesa.</span>
                </span>
              </p>
              <Link to={RUTAS.RESERVAS} className="btn btn-solido">
                Reservar mesa
              </Link>
            </>
          ) : (
            <>
              <p className="flex items-center gap-3">
                <motion.i
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                  className="fa-solid fa-user-plus inline-block text-2xl text-oro"
                  aria-hidden="true"
                ></motion.i>
                <span>
                  <strong className="font-display text-xl">Para reservar necesitás una cuenta.</strong>{" "}
                  <span className="text-suave">Es gratis y la creás en un minuto.</span>
                </span>
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to={RUTAS.REGISTRO} className="btn btn-solido">
                  Crear cuenta
                </Link>
                <Link to={RUTAS.LOGIN} state={{ desde: RUTAS.RESERVAS }} className="btn">
                  Ya tengo cuenta
                </Link>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default ComoReservar;
