import { motion } from "framer-motion";
import Encabezado from "../common/encabezado";

const MENUS = [
  {
    tipo: "Clásico · 7 pasos",
    nombre: "Raíz",
    descripcion: "La despensa del norte en su versión más pura.",
    pasos: ["Humita, queso de cabra, ají", "Trucha de arroyo, flor de zapallo", "Cordero de la quebrada", "Limón de Tucumán, albahaca"],
    precio: "$ 98.000",
    icono: "fa-solid fa-wheat-awn",
    color: "oro",
  },
  {
    tipo: "Degustación · 9 pasos",
    nombre: "Ónix",
    descripcion: "El menú que firma la casa, con cambios cada estación.",
    pasos: ["Ostra, cítricos del NOA", "Quinoa negra, hongos de pino", "Cabrito, maíz morado, ahumado", "Cacao tucumano, sal de Maras"],
    precio: "$ 142.000",
    icono: "fa-solid fa-gem",
    color: "vino",
    destacado: true,
  },
  {
    tipo: "Vegetal · 7 pasos",
    nombre: "Huerta",
    descripcion: "Verduras de productores locales, sin carne ni pescado.",
    pasos: ["Remolacha, miel de caña", "Zapallo asado, nuez pecán", "Berenjena, tahini de sésamo negro", "Higo, queso fresco, tomillo"],
    precio: "$ 89.000",
    icono: "fa-solid fa-leaf",
    color: "salvia",
  },
];

// Colores de cada menú, de la paleta del sitio (clases completas para que Tailwind las genere).
const COLORES = {
  oro: {
    banda: "bg-oro",
    icono: "border border-oro/50 text-oro-oscuro",
    tipo: "text-oro-oscuro",
    borde: "hover:border-oro",
    fondo: "bg-card",
    precio: "text-oro-oscuro",
    rombo: "before:bg-oro",
  },
  vino: {
    banda: "bg-oro-claro",
    icono: "border border-oro-claro/50 text-oro-claro",
    tipo: "text-oro-claro",
    borde: "hover:border-oro-claro",
    fondo: "bg-linear-160 from-vino to-[#4a1520]",
    precio: "text-oro-claro",
    rombo: "before:bg-oro-claro",
  },
  salvia: {
    banda: "bg-salvia",
    icono: "border border-salvia/60 text-salvia",
    tipo: "text-salvia",
    borde: "hover:border-salvia",
    fondo: "bg-card",
    precio: "text-salvia",
    rombo: "before:bg-salvia",
  },
};

// Descripción del restaurante: las tres propuestas de menú.
// Al pasar el mouse por una tarjeta, sube y se iluminan los pasos del menú.
const Experiencia = () => {
  return (
    <section id="menu" className="scroll-mt-19 px-4 py-19 lg:py-26">
      <div className="mx-auto max-w-6xl">
        <Encabezado
          etiqueta="Nuestros menús"
          titulo="Tres menús,"
          destacado="una misma cocina."
          bajada="Pasá el cursor por cada propuesta para ver los pasos. Todos los menús incluyen maridaje opcional con vinos de altura de los Valles Calchaquíes."
        />

        <div className="mt-14 grid gap-5.5 lg:grid-cols-3 lg:items-center">
          {MENUS.map((menu, i) => {
            const color = COLORES[menu.color];
            return (
              <motion.article
                key={menu.nombre}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1, delay: i * 0.15, ease: [0.2, 0.8, 0.2, 1] }}
                className={`group relative flex flex-col overflow-hidden border border-oro/30 px-7.5 pt-9.5 pb-7.5 transition-[translate,border-color,box-shadow] duration-700 hover:-translate-y-1.5 hover:shadow-[0_30px_50px_-34px_rgba(15,20,18,0.7)] ${color.fondo} ${color.borde} ${
                  menu.destacado ? "tema-oscuro min-h-105 lg:py-12" : "min-h-90"
                }`}
              >
                {/* Línea fina de color arriba */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-0.5 ${color.banda}`}
                />

                {menu.destacado && (
                  <span className="absolute top-5 right-5 border border-oro-claro/60 px-2.5 py-1 text-[10px] tracking-[0.2em] text-oro-claro uppercase">
                    El de la casa
                  </span>
                )}

                <span
                  className={`grid size-11 rotate-45 place-items-center ${color.icono}`}
                  aria-hidden="true"
                >
                  <i className={`${menu.icono} -rotate-45 text-sm`}></i>
                </span>

                <small className={`mt-5 text-[11px] tracking-[0.3em] uppercase ${color.tipo}`}>{menu.tipo}</small>
                <h3 className="mt-2 mb-2.5 text-[38px]">{menu.nombre}</h3>
                <p className="text-[15px] text-suave">{menu.descripcion}</p>

                <ul className="mt-4.5 grid gap-2 font-display text-xl italic">
                  {menu.pasos.map((paso, k) => (
                    <li
                      key={paso}
                      style={{ transitionDelay: `${k * 70}ms` }}
                      className={`flex items-baseline gap-2.5 transition-opacity duration-700 lg:opacity-70 group-hover:opacity-100 before:size-1.5 before:shrink-0 before:rotate-45 ${color.rombo}`}
                    >
                      {paso}
                    </li>
                  ))}
                </ul>

                <p className={`mt-auto pt-5.5 font-display text-3xl ${color.precio}`}>
                  {menu.precio}
                  <span className="ml-1.5 font-body text-sm tracking-[0.12em] text-suave">POR PERSONA</span>
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experiencia;