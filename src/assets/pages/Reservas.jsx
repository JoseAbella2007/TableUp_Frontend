import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  obtenerDisponibilidad,
  crearReserva,
} from "../service/reservasService";

import { obtenerToken } from "../service/sesion";
import CalendarioReserva from "../components/calendario/CalendarioReserva";
import PlanoMesas from "../components/reservas/plano-mesas";

import "./Reservas.css";

const fechaLocal = () => {
  const hoy = new Date();

  const anio = hoy.getFullYear();
  const mes = String(hoy.getMonth() + 1).padStart(2, "0");
  const dia = String(hoy.getDate()).padStart(2, "0");

  return `${anio}-${mes}-${dia}`;
};

// "2026-12-18" → "viernes 18 de diciembre"
const mostrarFechaLarga = (fecha) => {
  const [anio, mes, dia] = fecha.split("-").map(Number);
  const fechaReserva = new Date(anio, mes - 1, dia);
  const diaSemana = fechaReserva.toLocaleDateString("es-AR", { weekday: "long" });
  const nombreMes = fechaReserva.toLocaleDateString("es-AR", { month: "long" });
  return `${diaSemana} ${dia} de ${nombreMes}`;
};

function Reservas() {
  const navigate = useNavigate();

  const [fecha, setFecha] = useState("");
  const [comensales, setComensales] = useState(2);
  const [horario, setHorario] = useState("");

  // Mesa elegida en el plano (opcional): id y datos para mostrar en la confirmación.
  const [mesa, setMesa] = useState(null);
  const [mesaElegida, setMesaElegida] = useState(null);

  const [reservando, setReservando] = useState(false);

  const [error, setError] = useState("");
  const [confirmacion, setConfirmacion] = useState(null);

  // Evita dos solicitudes simultáneas por doble clic.
  const envioEnCurso = useRef(false);

  const cantidadValida =
    Number.isInteger(Number(comensales)) &&
    Number(comensales) >= 1 &&
    Number(comensales) <= 12;

  const fechaValida = fecha !== "" && fecha >= fechaLocal();

  // ====================================================
  // CONSULTAR DISPONIBILIDAD
  // ====================================================

  // Cada consulta tiene una "clave" (fecha, comensales y un contador para volver a pedir).
  // Mientras la respuesta guardada no corresponda a la clave actual, se está consultando.
  // Así no hace falta cambiar estados de forma sincrónica dentro del efecto.
  const [recarga, setRecarga] = useState(0);
  const claveConsulta =
    fechaValida && cantidadValida
      ? `${fecha}|${Number(comensales)}|${recarga}`
      : null;

  const [disponibilidad, setDisponibilidad] = useState({
    clave: null,
    horarios: [],
    error: "",
  });

  useEffect(() => {
    if (!claveConsulta) return;

    let activo = true;

    obtenerDisponibilidad(fecha, Number(comensales))
      .then((respuesta) => {
        if (!activo) return;

        setDisponibilidad({
          clave: claveConsulta,
          horarios: Array.isArray(respuesta.horarios)
            ? respuesta.horarios
            : [],
          error: "",
        });
      })
      .catch((errorConsulta) => {
        if (!activo) return;

        if (errorConsulta.response?.status === 401) {
          navigate("/login");
          return;
        }

        setDisponibilidad({
          clave: claveConsulta,
          horarios: [],
          error:
            errorConsulta.response?.data?.mensaje ||
            "No pudimos consultar los horarios disponibles.",
        });
      });

    return () => {
      activo = false;
    };
  }, [claveConsulta]); // eslint-disable-line react-hooks/exhaustive-deps

  const consultando =
    claveConsulta !== null && disponibilidad.clave !== claveConsulta;
  const horarios =
    claveConsulta !== null && !consultando ? disponibilidad.horarios : [];

  // Al cambiar fecha o comensales se limpia lo elegido antes.
  const limpiarEleccion = () => {
    setHorario("");
    setMesa(null);
    setMesaElegida(null);
    setError("");
    setConfirmacion(null);
  };

  const cambiarFecha = (nuevaFecha) => {
    setFecha(nuevaFecha);
    limpiarEleccion();
  };

  const cambiarComensales = (valor) => {
    setComensales(valor);
    limpiarEleccion();
  };

  const elegirHorario = (nuevoHorario) => {
    setHorario(nuevoHorario);
    setError("");
    setConfirmacion(null);
  };

  const elegirMesa = (id, datosMesa = null) => {
    setMesa(id);
    setMesaElegida(id ? datosMesa : null);
  };

  // ====================================================
  // VALIDAR HORARIO SELECCIONADO
  // ====================================================

  const horarioDisponible = horarios.some(
    (turno) =>
      turno.horario === horario &&
      turno.disponible === true
  );

  const formularioValido =
    fechaValida &&
    cantidadValida &&
    horarioDisponible &&
    !consultando &&
    !reservando;

  // ====================================================
  // CREAR RESERVA
  // ====================================================

  const manejarReserva = async (evento) => {
    evento.preventDefault();

    if (!formularioValido || envioEnCurso.current) return;

    const token = obtenerToken();

    if (!token) {
      navigate("/login");
      return;
    }

    envioEnCurso.current = true;

    setReservando(true);
    setError("");
    setConfirmacion(null);

    try {
      await crearReserva(
        {
          fecha,
          horario,
          comensales: Number(comensales),
          mesa,
        },
        token
      );

      setConfirmacion({
        fecha,
        horario,
        comensales: Number(comensales),
        mesa: mesaElegida,
      });

      setHorario("");
      setMesa(null);
      setMesaElegida(null);
    } catch (errorReserva) {
      const estado = errorReserva.response?.status;

      if (estado === 401) {
        navigate("/login");
        return;
      }

      if (estado === 409) {
        setError(
          errorReserva.response?.data?.mensaje ||
            "Ese horario ya no tiene mesas disponibles."
        );
        setHorario("");
        setMesa(null);
        setMesaElegida(null);
      } else {
        setError(
          errorReserva.response?.data?.mensaje ||
            "Ocurrió un problema al crear la reserva. Intentá nuevamente."
        );
      }
    } finally {
      envioEnCurso.current = false;
      setReservando(false);
      // Se vuelven a pedir los horarios para que se vean actualizados.
      setRecarga((n) => n + 1);
    }
  };

  // ====================================================
  // INTERFAZ
  // ====================================================

  return (
    <main className="reservas-pagina">
      <div className="reservas-contenedor">

        <header className="reservas-encabezado">
          <span className="reservas-etiqueta">
            ÓNIX · EXPERIENCIA GASTRONÓMICA
          </span>

          <h1>Reservá tu mesa</h1>

          <p>
            Elegí cuándo querés visitarnos y preparate
            para disfrutar de una experiencia única.
          </p>
        </header>

        <div className="reservas-tarjeta">

          <div className="reservas-tarjeta-titulo">
            <span>01 / TU EXPERIENCIA</span>
            <h2>Elegí tu próxima visita</h2>
          </div>

          <form onSubmit={manejarReserva}>

            <div className="reservas-campos">

              {/* CALENDARIO PERSONALIZADO */}

              <CalendarioReserva
                fecha={fecha}
                onChange={cambiarFecha}
              />

              {/* CANTIDAD DE COMENSALES */}

              <div className="reservas-campo">
                <label htmlFor="comensales-reserva">
                  Cantidad de comensales
                </label>

                <input
                  id="comensales-reserva"
                  type="number"
                  min="1"
                  max="12"
                  step="1"
                  value={comensales}
                  onChange={(evento) =>
                    cambiarComensales(evento.target.value)
                  }
                  required
                />

                {!cantidadValida && (
                  <small className="reservas-error-campo">
                    Ingresá un número entero entre 1 y 12.
                  </small>
                )}
              </div>

            </div>

            {/* HORARIOS DISPONIBLES */}

            <section className="reservas-horarios">

              <h3>Horarios disponibles</h3>

              {!fechaValida || !cantidadValida ? (
                <p className="reservas-ayuda">
                  Seleccioná una fecha válida y la cantidad
                  de comensales para consultar los horarios.
                </p>
              ) : consultando ? (
                <p className="reservas-ayuda">
                  Consultando disponibilidad...
                </p>
              ) : disponibilidad.error ? (
                <p className="reservas-ayuda">
                  {disponibilidad.error}
                </p>
              ) : horarios.length === 0 ? (
                <p className="reservas-ayuda">
                  Ese día el restaurante está cerrado.
                  Abrimos de martes a sábado a la noche
                  y los domingos al mediodía.
                </p>
              ) : (
                <div className="reservas-grilla-horarios">

                  {horarios.map((turno) => (
                    <button
                      key={turno.horario}
                      type="button"
                      disabled={
                        !turno.disponible ||
                        reservando
                      }
                      className={
                        horario === turno.horario
                          ? "reservas-horario seleccionado"
                          : "reservas-horario"
                      }
                      onClick={() =>
                        elegirHorario(turno.horario)
                      }
                    >
                      <strong>{turno.horario}</strong>

                      <small>
                        {turno.disponible
                          ? "Disponible"
                          : "Completo"}
                      </small>
                    </button>
                  ))}

                </div>
              )}

            </section>

            {/* PLANO DE MESAS (opcional): aparece al elegir un horario */}

            {horarioDisponible && (
              <section className="reservas-plano mt-8 mb-6">
                <PlanoMesas
                  fecha={fecha}
                  horario={horario}
                  comensales={Number(comensales)}
                  valor={mesa}
                  onCambiar={elegirMesa}
                />
              </section>
            )}

            {/* MENSAJES DE ERROR */}

            {error && (
              <div
                className="reservas-mensaje-error"
                role="alert"
              >
                {error}
              </div>
            )}

            {/* CONFIRMACIÓN */}

            {confirmacion && (
              <div
                className="reservas-mensaje-exito"
                role="status"
              >
                <h3>¡Tu reserva fue confirmada!</h3>

                <p>
                  Te esperamos el{" "}
                  <strong>{mostrarFechaLarga(confirmacion.fecha)}</strong>{" "}
                  a las{" "}
                  <strong>{confirmacion.horario}</strong>.
                </p>

                <p>
                  Mesa para{" "}
                  <strong>
                    {confirmacion.comensales}{" "}
                    {confirmacion.comensales === 1 ? "persona" : "personas"}
                  </strong>
                  {confirmacion.mesa ? (
                    <>
                      {" "}· Mesa{" "}
                      <strong>{confirmacion.mesa.nombre}</strong>
                    </>
                  ) : null}
                  .
                </p>

                <Link to="/mis-reservas">
                  Ver mis reservas
                </Link>
              </div>
            )}

            {/* BOTÓN DE CONFIRMACIÓN */}

            <button
              type="submit"
              className="reservas-boton-confirmar"
              disabled={!formularioValido}
            >
              {reservando
                ? "CONFIRMANDO RESERVA..."
                : "CONFIRMAR RESERVA"}
            </button>

          </form>
        </div>

        <div className="reservas-pie">
          <p>
            Cada encuentro merece una buena mesa.
          </p>

          <Link to="/">
            Volver al inicio
          </Link>
        </div>

      </div>
    </main>
  );
}

export default Reservas;