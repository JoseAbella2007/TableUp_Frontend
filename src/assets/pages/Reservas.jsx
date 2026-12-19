import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  obtenerDisponibilidad,
  crearReserva,
  cancelarReserva,
  obtenerMisReservas,
} from "../service/reservasService";

import { obtenerToken } from "../service/sesion";
import { crearPreferenciaPago, obtenerConfigSena } from "../service/pagosService";
import CalendarioReserva from "../components/calendario/CalendarioReserva";
import PlanoMesas from "../components/reservas/plano-mesas";

import logoMercadoPago from "../logos/mercado-pago.svg";

import "./Reservas.css";

const SENA_POR_COMENSAL_POR_DEFECTO = 20000;
const MAX_COMENSALES = 8;

const formatearMonto = (monto) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(monto);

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

  // Seña: el back informa si está activa y el monto por comensal (GET /api/pagos/config).
  const [senaActiva, setSenaActiva] = useState(true);
  const [senaPorComensal, setSenaPorComensal] = useState(SENA_POR_COMENSAL_POR_DEFECTO);

  useEffect(() => {
    let activo = true;
    obtenerConfigSena()
      .then((config) => {
        if (!activo) return;
        setSenaActiva(Boolean(config.senaActiva));
        if (config.senaPorComensal) setSenaPorComensal(config.senaPorComensal);
      })
      .catch(() => {
        // Si no se puede consultar, se mantiene el comportamiento con seña.
      });
    return () => {
      activo = false;
    };
  }, []);

  // Evita dos solicitudes simultáneas por doble clic.
  const envioEnCurso = useRef(false);

  // Liberando la reserva pendiente para cambiar día, horario o mesa.
  const [modificando, setModificando] = useState(false);

  // Si la persona tiene una reserva con la seña sin pagar (por ejemplo, volvió desde
  // Mercado Pago sin pagar), se la muestra para que pueda pagarla o cambiarla.
  useEffect(() => {
    const token = obtenerToken();
    if (!token) return;
    let activo = true;

    obtenerMisReservas(token)
      .then((datos) => {
        if (!activo) return;
        const pendiente = (datos.reservas ?? []).find(
          (reserva) =>
            reserva.estado === "confirmada" &&
            reserva.sena?.estado === "pendiente" &&
            new Date(reserva.sena.venceEn) > new Date()
        );
        if (pendiente) {
          setConfirmacion((actual) => actual ?? pendiente);
          setFecha((actual) => actual || pendiente.fecha);
          setComensales(pendiente.comensales);
        }
      })
      .catch(() => {
        // Si no se puede consultar, la página sigue funcionando igual.
      });

    return () => {
      activo = false;
    };
  }, []);

  // Si la persona vuelve desde Mercado Pago con el botón "Atrás", el navegador puede
  // mostrar la página tal como quedó (con "Procesando..."). Se destraba el formulario.
  useEffect(() => {
    const alVolver = (evento) => {
      if (evento.persisted) {
        envioEnCurso.current = false;
        setReservando(false);
      }
    };
    window.addEventListener("pageshow", alVolver);
    return () => window.removeEventListener("pageshow", alVolver);
  }, []);

  const cantidadValida =
    Number.isInteger(Number(comensales)) &&
    Number(comensales) >= 1 &&
    Number(comensales) <= MAX_COMENSALES;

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

  // Cambiar día, horario o mesa de una reserva que todavía no se pagó:
  // se cancela la reserva pendiente (libera la mesa) y se vuelve a elegir.
  const modificarReserva = async () => {
    if (!confirmacion?._id || modificando) return;

    setModificando(true);
    setError("");

    try {
      await cancelarReserva(confirmacion._id, obtenerToken());
    } catch (errorCancelar) {
      if (errorCancelar.response?.status === 401) {
        navigate("/login");
        return;
      }
      // Si ya estaba cancelada (por ejemplo, venció), igual se puede elegir de nuevo.
      if (errorCancelar.response?.status !== 400) {
        setError(
          errorCancelar.response?.data?.mensaje ||
            "No pudimos liberar la reserva. Intentá de nuevo."
        );
        setModificando(false);
        return;
      }
    }

    setConfirmacion(null);
    setHorario("");
    setMesa(null);
    setMesaElegida(null);
    setModificando(false);
    setRecarga((n) => n + 1);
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

    if (envioEnCurso.current || reservando) return;
    if (!confirmacion && !formularioValido) return;

    const token = obtenerToken();

    if (!token) {
      navigate("/login");
      return;
    }

    envioEnCurso.current = true;
    setReservando(true);
    setError("");

    let reserva = confirmacion;

    try {
      // Solo se crea la reserva una vez.
      // Si falla la preferencia, se reintenta con la misma reserva.
      if (!reserva) {
        const respuesta = await crearReserva(
          {
            fecha,
            horario,
            comensales: Number(comensales),
            mesa,
          },
          token
        );

        reserva = respuesta.reserva;

        if (!reserva?._id) {
          throw new Error(
            "No pudimos identificar la reserva. Revisá Mis reservas antes de volver a intentarlo."
          );
        }

        setConfirmacion(reserva);
      }

      // Sin seña (SENA_ACTIVA=false en el back): la reserva ya quedó confirmada, no hay nada que pagar.
      if (!reserva.sena?.estado) {
        return;
      }

      if (reserva.sena?.estado !== "pendiente") {
        throw new Error(
          "La reserva no tiene una seña pendiente. Consultá Mis reservas."
        );
      }

      const preferencia = await crearPreferenciaPago(reserva._id);

      if (!preferencia.link) {
        throw new Error("Mercado Pago no devolvió un enlace de pago.");
      }

      setConfirmacion((actual) => ({
        ...actual,
        sena: preferencia.sena || actual.sena,
      }));

      window.location.href = preferencia.link;
    } catch (errorReserva) {
      const estado = errorReserva.response?.status;

      if (estado === 401) {
        navigate("/login");
        return;
      }

      if (estado === 410 && reserva) {
        setConfirmacion({
          ...reserva,
          estado: "cancelada",
          sena: { ...reserva.sena, estado: "vencida" },
        });
      }

      if (estado === 409 && !reserva) {
        setHorario("");
        setMesa(null);
        setMesaElegida(null);
      }

      if (estado === 409 && errorReserva.response?.data?.sena) {
        setConfirmacion({
          ...reserva,
          sena: errorReserva.response.data.sena,
        });
      }

      setError(
        errorReserva.response?.data?.mensaje ||
          errorReserva.message ||
          "No se pudo iniciar el pago. Intentá nuevamente."
      );
    } finally {
      envioEnCurso.current = false;
      setReservando(false);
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

            <fieldset
              disabled={reservando || Boolean(confirmacion)}
              className="contents"
            >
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
                  max={MAX_COMENSALES}
                  step="1"
                  value={comensales}
                  onChange={(evento) =>
                    cambiarComensales(evento.target.value)
                  }
                  required
                />

                {!cantidadValida && (
                  <small className="reservas-error-campo">
                    Ingresá un número entero entre 1 y {MAX_COMENSALES}.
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
                  bloqueado={Boolean(confirmacion)}
                />
              </section>
            )}

            </fieldset>

            {senaActiva && cantidadValida && (
              <section className="reservas-horarios">
                <h3>Seña de la reserva</h3>

                <p>
                  <strong className="text-2xl">
                    {formatearMonto(
                      confirmacion?.sena?.monto ??
                      Number(comensales) * senaPorComensal
                    )}
                  </strong>
                </p>

                <p className="reservas-ayuda">
                  {comensales} comensales × {formatearMonto(senaPorComensal)}.
                  Una vez creada la reserva, tenés 15 minutos para pagar la seña.
                </p>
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

            {confirmacion && (
              <section className="reservas-horarios" role="status">
                <h3>
                  {!confirmacion.sena?.estado
                    ? "¡Reserva confirmada!"
                    : confirmacion.sena?.estado === "vencida"
                    ? "El plazo de pago venció"
                    : confirmacion.sena?.estado === "pagada"
                    ? "Seña pagada"
                    : "Reserva registrada"}
                </h3>

                <p>
                  {!confirmacion.sena?.estado
                    ? "Te esperamos en Ónix."
                    : confirmacion.sena?.estado === "pendiente"
                    ? "Tu mesa queda reservada temporalmente. Completá el pago de la seña."
                    : "Consultá el estado de tu reserva."}
                </p>

                <p>
                  {mostrarFechaLarga(confirmacion.fecha)} a las{" "}
                  {confirmacion.horario}, para {confirmacion.comensales}{" "}
                  {Number(confirmacion.comensales) === 1 ? "persona" : "personas"}
                  {mesaElegida?.nombre ? ` · Mesa ${mesaElegida.nombre}` : ""}.
                </p>

                <div className="reservas-confirmacion-acciones">
                  {confirmacion.estado !== "cancelada" &&
                    confirmacion.sena?.estado !== "pagada" &&
                    confirmacion.sena?.estado !== "vencida" && (
                      <button
                        type="button"
                        onClick={modificarReserva}
                        disabled={modificando || reservando}
                        className="reservas-boton-secundario"
                      >
                        <i className="fa-solid fa-pen" aria-hidden="true" />{" "}
                        {modificando ? "Liberando la mesa..." : "Cambiar día, horario o mesa"}
                      </button>
                    )}

                  <Link to="/mis-reservas" className="reservas-enlace">
                    Ver mis reservas
                  </Link>
                </div>
              </section>
            )}

            {/* BOTÓN DE CONFIRMACIÓN */}

            <button
              type="submit"
              className="reservas-boton-confirmar"
              disabled={
                reservando ||
                (confirmacion
                  ? confirmacion.sena?.estado !== "pendiente"
                  : !formularioValido)
              }
            >
              <span className="reservas-pago-contenido">
                {senaActiva && (
                  <img
                    src={logoMercadoPago}
                    alt=""
                    className="reservas-pago-logo"
                  />
                )}

                <span>
                  {reservando
                    ? "PROCESANDO..."
                    : !senaActiva
                    ? "CONFIRMAR RESERVA"
                    : confirmacion
                    ? "REINTENTAR PAGO"
                    : "PAGAR SEÑA CON MERCADO PAGO"}
                </span>

                {senaActiva && (
                  <i
                    className="fa-solid fa-credit-card reservas-pago-tarjeta"
                    aria-hidden="true"
                  />
                )}
              </span>
            </button>

            {senaActiva && (
              <p className="reservas-pago-seguro">
                <i className="fa-solid fa-lock" aria-hidden="true" />
                Pago seguro a través de Mercado Pago
              </p>
            )}

          </form>
        </div>

        <div className="reservas-pie">
          <p>
            Cada encuentro merece una buena mesa.
          </p>

          <Link to="/" className="reservas-volver">
            <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Volver al inicio
          </Link>
        </div>

      </div>
    </main>
  );
}

export default Reservas;