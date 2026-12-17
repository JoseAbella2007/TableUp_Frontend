import { useRef, useState } from "react";
import Encabezado from "../components/common/encabezado";
import FotoGaleria from "../components/galeria/foto-galeria";
import ModalGaleria from "../components/galeria/modal-galeria";
import { FOTOS_GALERIA } from "../data/galeria";

const Galeria = () => {
  const [abierta, setAbierta] = useState(null); // índice de la foto en la vista ampliada, o null
  const botones = useRef([]);

  // Al cerrar, el foco vuelve a la foto que estaba abierta (importante para quien usa teclado).
  const cerrar = () => {
    const indice = abierta;
    setAbierta(null);
    requestAnimationFrame(() => botones.current[indice]?.querySelector("button")?.focus());
  };

  return (
    <section className="px-4 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Encabezado
          principal
          etiqueta="Galería"
          titulo="Galería"
          destacado="lo que pasa en la mesa."
          bajada="Nuestro salón, el ventanal y el patio, y los platos de los tres menús: Raíz, Ónix y Huerta. Tocá una foto para verla en grande."
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {FOTOS_GALERIA.map((foto, i) => (
            <li
              key={foto.id}
              ref={(el) => {
                botones.current[i] = el;
              }}
            >
              <FotoGaleria foto={foto} onAbrir={() => setAbierta(i)} />
            </li>
          ))}
        </ul>
      </div>

      {abierta !== null && (
        <ModalGaleria fotos={FOTOS_GALERIA} indice={abierta} onCambiar={setAbierta} onCerrar={cerrar} />
      )}
    </section>
  );
};

export default Galeria;
