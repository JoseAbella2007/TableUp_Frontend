import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  obtenerDisponibilidad,
  crearReserva,
} from "../service/reservasService";

import { obtenerToken } from "../service/sesion";
import CalendarioReserva from "../components/calendario/CalendarioReserva";

import "./Reservas.css";

const fechaLocal = () => {
  const hoy = new Date();

  const anio = hoy.getFullYear();
  const mes = String(hoy.getMonth() + 1).padStart(2, "0");
  const dia = String(hoy.getDate()).padStart(2, "0");

  return `${anio}-${mes}-${dia}`;
};

function Reservas() {
  const navigate = useNavigate();

  const [fecha, setFecha] = useState("");
  const [comensales, setComensales] = useState(2);
  const [horario, setHorario] = useState("");

  const [horarios, setHorarios] = useState([]);
  const [consultando, setConsultando] = useState(false);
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

  useEffect(() => {
    let activo = true;

    setHorarios([]);
    setHorario("");
    setError("");
    setConfirmacion(null);

    if (!fechaValida || !cantidadValida) {
      setConsultando(false);

      return () => {
        activo = false;
      };
    }

    const consultar = async () => {
      setConsultando(true);

      try {
        const respuesta = await obtenerDisponibilidad(
          fecha,
          Number(comensales)
        );

        if (!activo) return;

        setHorarios(
          Array.isArray(respuesta.horarios)
            ? respuesta.horarios
            : []
        );
      } catch (errorConsulta) {
        if (!activo) return;

        const estado = errorConsulta.response?.status;

        if (estado === 401) {
          navigate("/login");
          return;
        }

        setError(
          errorConsulta.response?.data?.mensaje ||
            "No pudimos consultar los horarios disponibles."
        );
      } finally {
        if (activo) {
          setConsultando(false);
        }
      }
    };

    consultar();

    return () => {
      activo = false;
    };
  }, [fecha, comensales, fechaValida, cantidadValida, navigate]);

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

    let reservaCreada = false;

    try {
      await crearReserva(
        {
          fecha,
          horario,
          comensales: Number(comensales),
        },
        token
      );

      reservaCreada = true;

      setConfirmacion({
        fecha,
        horario,
        comensales: Number(comensales),
      });

      setHorario("");

      // Actualizamos los horarios después de reservar.
      try {
        const disponibilidad = await obtenerDisponibilidad(
          fecha,
          Number(comensales)
        );

        setHorarios(
          Array.isArray(disponibilidad.horarios)
            ? disponibilidad.horarios
            : []
        );
      } catch {
        // La reserva ya fue creada.
        // No mostramos un error que pueda confundir al usuario.
        setHorarios([]);
      }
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

        try {
          const disponibilidad = await obtenerDisponibilidad(
            fecha,
            Number(comensales)
          );

          setHorarios(
            Array.isArray(disponibilidad.horarios)
              ? disponibilidad.horarios
              : []
          );
        } catch {
          setHorarios([]);
        }

        return;
      }

      if (!reservaCreada) {
        setError(
          errorReserva.response?.data?.mensaje ||
            "Ocurrió un problema al crear la reserva. Intentá nuevamente."
        );
      }
    } finally {
      envioEnCurso.current = false;
      setReservando(false);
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
                onChange={setFecha}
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
                    setComensales(evento.target.value)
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
              ) : horarios.length === 0 ? (
                <p className="reservas-ayuda">
                  No encontramos turnos disponibles para
                  esta fecha.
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
                        setHorario(turno.horario)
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
                  <strong>{confirmacion.fecha}</strong>{" "}
                  a las{" "}
                  <strong>{confirmacion.horario}</strong>.
                </p>

                <p>
                  Mesa para{" "}
                  <strong>
                    {confirmacion.comensales} personas
                  </strong>.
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