import { useState } from "react";
import { DayPicker } from "react-day-picker";
import { es } from "date-fns/locale";
import "react-day-picker/style.css";

import "./CalendarioReserva.css";

const convertirFecha = (fecha) => {
  if (!fecha) return undefined;

  const [anio, mes, dia] = fecha.split("-").map(Number);

  return new Date(anio, mes - 1, dia);
};

const formatearFecha = (fecha) => {
  if (!fecha) return "";

  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const dia = String(fecha.getDate()).padStart(2, "0");

  return `${anio}-${mes}-${dia}`;
};

const mostrarFecha = (fecha) => {
  if (!fecha) return "Seleccioná una fecha";

  return new Intl.DateTimeFormat("es-AR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(convertirFecha(fecha));
};

function CalendarioReserva({ fecha, onChange }) {
  const [abierto, setAbierto] = useState(false);

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  const seleccionarFecha = (dia) => {
    if (!dia) return;

    onChange(formatearFecha(dia));
    setAbierto(false);
  };

  return (
    <div className="calendario-reserva">
      <label htmlFor="boton-fecha-reserva">
        Fecha de la reserva
      </label>

      <button
        id="boton-fecha-reserva"
        type="button"
        className={`calendario-reserva-boton ${
          abierto ? "calendario-reserva-boton-activo" : ""
        }`}
        onClick={() => setAbierto(!abierto)}
        aria-expanded={abierto}
        aria-controls="calendario-reserva-panel"
      >
        <span>{mostrarFecha(fecha)}</span>
        <span aria-hidden="true">▦</span>
      </button>

      {abierto && (
        <div
          id="calendario-reserva-panel"
          className="calendario-reserva-panel"
        >
          <DayPicker
            mode="single"
            locale={es}
            weekStartsOn={1}
            selected={convertirFecha(fecha)}
            onSelect={seleccionarFecha}
            // Días pasados y lunes (el restaurante está cerrado).
            disabled={[{ before: hoy }, { dayOfWeek: [1] }]}
            startMonth={new Date(hoy.getFullYear(), hoy.getMonth())}
            defaultMonth={convertirFecha(fecha) || hoy}
            showOutsideDays
          />
        </div>
      )}
    </div>
  );
}

export default CalendarioReserva;