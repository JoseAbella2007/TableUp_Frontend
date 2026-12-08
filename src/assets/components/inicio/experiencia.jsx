import { motion } from "framer-motion";
import Encabezado from "../common/encabezado";

const MENUS = [
  {
    tipo: "Clásico · 7 tiempos",
    nombre: "Raíz",
    descripcion: "La despensa del norte en su versión más pura.",
    pasos: ["Humita, queso de cabra, ají", "Trucha de arroyo, flor de zapallo", "Cordero de la quebrada", "Limón de Tucumán, albahaca"],
    precio: "$ 98.000",
  },
  {
    tipo: "Degustación · 9 tiempos",
    nombre: "Ónix",
    descripcion: "El menú que firma la casa, con cambios cada estación.",
    pasos: ["Ostra, cítricos del NOA", "Quinoa negra, hongos de pino", "Cabrito, maíz morado, ahumado", "Cacao tucumano, sal de Maras"],
    precio: "$ 142.000",
  },
  {
    tipo: "Vegetal · 7 tiempos",
    nombre: "Huerta",
    descripcion: "Verduras de productores locales, sin carne ni pescado.",
    pasos: ["Remolacha, miel de caña", "Zapallo asado, nuez pecán", "Berenjena, tahini de sésamo negro", "Higo, queso fresco, tomillo"],
    precio: "$ 89.000",
  },
];

// Descripción del restaurante: las tres propuestas de menú.
// Al pasar el mouse por una tarjeta, sube y se iluminan los pasos del menú.
const Experiencia = () => {
  return (
    <section id="experiencia" className="scroll-mt-19 px-4 py-19 lg:py-26">
      <div className="mx-auto max-w-6xl">
        <Encabezado
          etiqueta="La experiencia"
          titulo="Tres noches distintas,"
          destacado="una misma cocina."
          bajada="Pasá el cursor por cada propuesta para ver los tiempos. Todos los menús incluyen maridaje opcional con vinos de altura de los Valles Calchaquíes."
        />

        <div className="mt-14 grid gap-5.5 lg:grid-cols-3">
          {MENUS.map((menu, i) => (
            <motion.article
              key={menu.nombre}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, delay: i * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
              className="group flex min-h-85 flex-col border border-oro/30 bg-linear-160 from-card to-fondo px-7.5 pt-8.5 pb-7.5 transition-[translate,border-color] duration-500 hover:-translate-y-2 hover:border-oro"
            >
              <small className="text-[11px] tracking-[0.3em] text-oro uppercase">{menu.tipo}</small>
              <h3 className="mt-3.5 mb-2.5 text-[34px]">{menu.nombre}</h3>
              <p className="text-[15px] text-suave">{menu.descripcion}</p>

              <ul className="mt-4.5 grid gap-2 font-display text-xl italic">
                {menu.pasos.map((paso, k) => (
                  <li
                    key={paso}
                    style={{ transitionDelay: `${k * 70}ms` }}
                    className="flex items-baseline gap-2.5 transition duration-500 lg:-translate-x-2 lg:opacity-55 group-hover:translate-x-0 group-hover:opacity-100 before:size-1.5 before:shrink-0 before:rotate-45 before:bg-oro"
                  >
                    {paso}
                  </li>
                ))}
              </ul>

              <p className="mt-auto pt-5.5 font-display text-3xl text-oro-oscuro">
                {menu.precio}
                <span className="ml-1.5 font-body text-sm tracking-[0.12em] text-suave">POR PERSONA</span>
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experiencia;