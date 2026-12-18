import Contador from "./contador";

const DATOS = [
  { valor: 2, texto: "Estrellas" },
  { valor: 9, texto: "Pasos en la degustación" },
  { valor: 32, texto: "Cubiertos por noche" },
  { valor: 3, texto: "Ambientes a elegir" },
];

// Fila de datos destacados del restaurante, al pie del hero.
const Datos = () => {
  return (
    <ul className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-x-6 gap-y-2.5 border-t border-oro/30 lg:grid-cols-4">
      {DATOS.map((dato) => (
        <li key={dato.texto} className="flex flex-col gap-0.5 pt-6">
          <b className="font-display text-[clamp(34px,4vw,54px)] leading-none font-light text-oro-oscuro">
            <Contador valor={dato.valor} />
          </b>
          <span className="text-xs tracking-[0.24em] text-suave uppercase">{dato.texto}</span>
        </li>
      ))}
    </ul>
  );
};

export default Datos;