import { useState } from "react";

const texto = (n) => `${String(n).replace(".", ",")} de 5 estrellas`;

// Estrellas para mostrar una calificación (acepta medias: 4,5).
// Para el lector de pantalla se lee como "4,5 de 5 estrellas".
export const Estrellas = ({ valor = 0, tamano = "text-base", className = "" }) => (
  <span role="img" aria-label={texto(valor)} className={`inline-flex gap-0.5 text-oro ${tamano} ${className}`}>
    {[1, 2, 3, 4, 5].map((n) => {
      const icono =
        valor >= n ? "fa-solid fa-star" : valor >= n - 0.5 ? "fa-solid fa-star-half-stroke" : "fa-regular fa-star";
      return <i key={n} className={icono} aria-hidden="true"></i>;
    })}
  </span>
);

// Selector de estrellas para el formulario: es un grupo de radios, así se usa con teclado
// (Tab para entrar, flechas para elegir) y el lector de pantalla dice "3 estrellas, 3 de 5".
export const ElegirEstrellas = ({ valor, onCambiar, error, idError, nombre = "estrellas" }) => {
  const [encima, setEncima] = useState(0);
  const mostrar = encima || valor;
  const etiquetas = ["", "Malo", "Regular", "Bueno", "Muy bueno", "Excelente"];

  return (
    <fieldset aria-describedby={idError} aria-invalid={error ? "true" : "false"}>
      <legend className="text-[11px] tracking-[0.3em] text-oro uppercase">
        Tu calificación <span aria-hidden="true" className="text-[#e07a6a]">*</span>
      </legend>
      <div className="mt-2 flex items-center gap-3" onMouseLeave={() => setEncima(0)}>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <label
              key={n}
              onMouseEnter={() => setEncima(n)}
              className="cursor-pointer text-3xl text-oro transition-transform hover:scale-110 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-oro"
            >
              <input
                type="radio"
                name={nombre}
                value={n}
                checked={valor === n}
                onChange={() => onCambiar(n)}
                className="sr-only"
              />
              <i className={mostrar >= n ? "fa-solid fa-star" : "fa-regular fa-star"} aria-hidden="true"></i>
              <span className="sr-only">
                {n} {n === 1 ? "estrella" : "estrellas"}
              </span>
            </label>
          ))}
        </div>
        <span className="min-w-24 text-sm text-niebla" aria-hidden="true">
          {etiquetas[mostrar]}
        </span>
      </div>
    </fieldset>
  );
};
