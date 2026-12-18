import { motion } from "framer-motion";
import Encabezado from "../common/encabezado";
import { FOTOS_GALERIA } from "../../data/galeria";
import { urlMiniatura, srcSetMiniatura } from "../../data/medios";

const SUAVE = [0.2, 0.8, 0.2, 1];

// Lo que distingue a la cocina de Ónix, en tres ideas.
const PILARES = [
  { icono: "fa-solid fa-utensils", titulo: "Menús por pasos", texto: "Platos chicos que salen de a uno, pensados como un recorrido." },
  { icono: "fa-solid fa-wheat-awn", titulo: "Producto de la quebrada", texto: "Maíz, cabrito, cítricos y quesos de productores del norte." },
  { icono: "fa-solid fa-hourglass-half", titulo: "Servicio sin apuro", texto: "La mesa es tuya toda la noche. Acá nadie te apura." },
];

// Foto de un plato de la galería: el cabrito al fuego del menú Ónix.
const FOTO = FOTOS_GALERIA.find((foto) => foto.titulo === "Cabrito al fuego");

// Quiénes somos en el inicio: qué es Ónix y qué tipo de cocina hace.
const CocinaAutor = () => {
  return (
    <section id="cocina" className="tema-oscuro scroll-mt-19 px-4 py-19 lg:py-26">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <Encabezado
            etiqueta="Cocina de autor"
            titulo="Cocina de autor,"
            destacado="raíz del norte."
            bajada="Cocinamos con lo que da la tierra tucumana y lo servimos despacio, a la luz de las velas, al pie del cerro San Javier."
          />

          <ul className="mt-10 grid gap-6 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {PILARES.map((pilar, i) => (
              <motion.li
                key={pilar.titulo}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: SUAVE }}
                className="border-t border-oro/30 pt-4"
              >
                <i className={`${pilar.icono} text-lg text-oro`} aria-hidden="true"></i>
                <h3 className="mt-2 font-display text-2xl">{pilar.titulo}</h3>
                <p className="mt-1 text-sm text-suave">{pilar.texto}</p>
              </motion.li>
            ))}
          </ul>
        </div>

        <motion.figure
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: SUAVE }}
          className="relative"
        >
          <img
            src={urlMiniatura(FOTO.id, 800)}
            srcSet={srcSetMiniatura(FOTO.id)}
            sizes="(min-width: 1024px) 45vw, 100vw"
            alt={FOTO.alt}
            loading="lazy"
            className="aspect-4/3 w-full border border-oro/30 object-cover"
          />
          {/* Marco dorado desplazado, decorativo */}
          <span aria-hidden="true" className="absolute -right-3 -bottom-3 -z-10 h-full w-full border border-oro/40" />
        </motion.figure>
      </div>
    </section>
  );
};

export default CocinaAutor;
