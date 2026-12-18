import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Encabezado from "../common/encabezado";
import { RUTAS } from "../../routes/rutas";
import { FOTOS_GALERIA } from "../../data/galeria";
import { urlMiniatura, srcSetMiniatura } from "../../data/medios";

const SUAVE = [0.2, 0.8, 0.2, 1];

// Las tres zonas del restaurante (las mismas del plano de mesas), con las fotos reales de la galería.
const ZONAS = [
  { foto: FOTOS_GALERIA[0], nombre: "Salón", texto: "Mesas largas y velas, el corazón de la casa." },
  { foto: FOTOS_GALERIA[1], nombre: "Ventanal", texto: "Frente al verde del cerro." },
  { foto: FOTOS_GALERIA[2], nombre: "Patio", texto: "Al aire libre, bajo el árbol y los faroles." },
];

const ElLugar = () => {
  return (
    <section id="lugar" className="tema-oscuro scroll-mt-19 px-4 py-19 lg:py-26">
      <div className="mx-auto max-w-6xl">
        <Encabezado
          etiqueta="El lugar"
          titulo="Luz baja, mesas largas,"
          destacado="platos lentos."
          bajada="Tres ambientes para elegir al reservar. Mirá cómo es cada uno."
        />

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {ZONAS.map((zona, i) => (
            <motion.li
              key={zona.nombre}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: i * 0.12, ease: SUAVE }}
            >
              <figure className="group overflow-hidden border border-oro/30">
                <div className="overflow-hidden">
                  <img
                    src={urlMiniatura(zona.foto.id, 600)}
                    srcSet={srcSetMiniatura(zona.foto.id)}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    alt={zona.foto.alt}
                    loading="lazy"
                    className="aspect-4/3 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <figcaption className="bg-card px-5 py-4">
                  <p className="font-display text-2xl">{zona.nombre}</p>
                  <p className="text-sm text-suave">{zona.texto}</p>
                </figcaption>
              </figure>
            </motion.li>
          ))}
        </ul>

        <Link
          to={RUTAS.GALERIA}
          className="mt-8 inline-flex items-center gap-2 text-sm tracking-[0.12em] text-oro-oscuro uppercase underline-offset-4 hover:underline"
        >
          Ver la galería completa
          <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </Link>
      </div>
    </section>
  );
};

export default ElLugar;
