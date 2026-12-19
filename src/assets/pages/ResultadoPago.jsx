import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  verificarPago,
  crearPreferenciaPago,
} from "../service/pagosService";

const formatearMonto = (monto) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(monto);

function ResultadoPago() {
  const [parametros] = useSearchParams();

  const reservaId = parametros.get("reserva");
  const paymentId = parametros.get("payment_id");

  const pagoId =
    paymentId && /^\d+$/.test(paymentId)
      ? paymentId
      : undefined;

  // Orden de compra: sirve para encontrar los pagos pendientes al instante.
  const ordenParam = parametros.get("merchant_order_id");
  const ordenId =
    ordenParam && /^\d+$/.test(ordenParam)
      ? ordenParam
      : undefined;

  const [resultado, setResultado] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [recarga, setRecarga] = useState(0);
  const [reintentando, setReintentando] = useState(false);

  const envioEnCurso = useRef(false);

  useEffect(() => {
    let activo = true;

    if (!reservaId) {
      return;
    }

    verificarPago(reservaId, pagoId, ordenId)
      .then((datos) => {
        if (!activo) return;
        setResultado(datos);
        setError("");
      })
      .catch((err) => {
        if (!activo) return;

        setError(
          err.response?.data?.mensaje ||
            "No pudimos verificar el estado del pago."
        );
      })
      .finally(() => {
        if (activo) setCargando(false);
      });

    return () => {
      activo = false;
    };
  }, [reservaId, pagoId, ordenId, recarga]);

  const actualizarEstado = () => {
    setCargando(true);
    setError("");
    setRecarga((actual) => actual + 1);
  };

  const reintentarPago = async () => {
    if (envioEnCurso.current || !reservaId) return;

    envioEnCurso.current = true;
    setReintentando(true);
    setError("");

    try {
      const actual = await verificarPago(reservaId);
      setResultado(actual);

      if (
        actual.sena?.estado !== "pendiente" ||
        actual.estadoReserva === "cancelada"
      ) {
        return;
      }

      if (
        actual.estadoPago &&
        !["rejected", "cancelled"].includes(actual.estadoPago)
      ) {
        return;
      }

      const preferencia = await crearPreferenciaPago(reservaId);

      if (!preferencia.link) {
        throw new Error("No se recibió el enlace de pago.");
      }

      window.location.href = preferencia.link;
    } catch (err) {
      setError(
        err.response?.data?.mensaje ||
          err.message ||
          "No se pudo reintentar el pago."
      );
    } finally {
      envioEnCurso.current = false;
      setReintentando(false);
    }
  };

  const estadoSena = resultado?.sena?.estado;

  const pagada = estadoSena === "pagada";

  const vencida =
    estadoSena === "vencida" ||
    resultado?.estadoReserva === "cancelada";

  const rechazada =
    estadoSena === "pendiente" &&
    ["rejected", "cancelled"].includes(resultado?.estadoPago);

  const puedeReintentar =
    !vencida &&
    estadoSena === "pendiente" &&
    (rechazada || !resultado?.estadoPago);

  let titulo = "Pago pendiente";

  let mensaje =
    "Todavía no se confirmó el pago de tu seña.";

  let icono = "fa-clock";
  let color = "text-amber-400";

  if (vencida) {
    titulo = "Reserva cancelada";
    mensaje = "La reserva ya no está disponible. Podés realizar una nueva.";
    icono = "fa-calendar-xmark";
    color = "text-red-400";
  } else if (pagada) {
    titulo = "¡Pago aprobado!";
    mensaje = "Tu seña fue abonada correctamente. Te esperamos en Ónix.";
    icono = "fa-circle-check";
    color = "text-emerald-400";
  } else if (rechazada) {
    titulo = "Pago rechazado";
    mensaje = "No se pudo completar el pago. Podés intentarlo nuevamente.";
    icono = "fa-circle-xmark";
    color = "text-red-400";
  }

  // Si el back explica el motivo (por ejemplo, fondos insuficientes), se muestra ese mensaje.
  if (!vencida && !pagada && resultado?.mensajePago) {
    mensaje = resultado.mensajePago;
  }

  return (
    <main className="tema-oscuro flex min-h-[75vh] items-center justify-center px-4 py-16">
      <section className="w-full max-w-xl border border-oro/30 bg-onix-claro p-6 text-center shadow-xl sm:p-12">

        {!reservaId ? (
          <>
            <h1 className="font-display text-3xl text-white">
              Reserva no identificada
            </h1>
            <p className="mt-4 text-suave">
              No encontramos la referencia de tu reserva.
            </p>
          </>
        ) : cargando ? (
          <p role="status" className="text-oro">
            Verificando el estado de tu pago...
          </p>
        ) : (
          <>
            {resultado && (
              <>
                <i
                  className={`fa-solid ${icono} mb-6 text-6xl ${color}`}
                  aria-hidden="true"
                />

                <h1 className="font-display text-3xl text-white sm:text-4xl">
                  {titulo}
                </h1>

                <p className="mt-4 text-suave">
                  {mensaje}
                </p>

                {resultado.sena?.monto != null && (
                  <div className="my-8 border-y border-oro/20 py-6">
                    <p className="text-sm text-suave">
                      Importe de la seña
                    </p>
                    <strong className="mt-2 block text-3xl text-oro">
                      {formatearMonto(resultado.sena.monto)}
                    </strong>
                  </div>
                )}
              </>
            )}

            {error && (
              <p
                role="alert"
                className="my-4 border border-red-500/30 bg-red-500/10 p-4 text-red-400"
              >
                {error}
              </p>
            )}

            {puedeReintentar && (
              <button
                type="button"
                onClick={reintentarPago}
                disabled={reintentando}
                className="btn btn-solido mb-4 w-full disabled:opacity-50"
              >
                {reintentando ? "Procesando..." : "Reintentar pago"}
              </button>
            )}

            {(!resultado || (!pagada && !vencida)) && (
              <button
                type="button"
                onClick={actualizarEstado}
                disabled={reintentando}
                className="mb-4 w-full border border-oro/40 px-5 py-3 text-oro hover:bg-oro/10"
              >
                Actualizar estado del pago
              </button>
            )}
          </>
        )}

        <div className="mt-6 flex flex-col gap-4">
          <Link to="/mis-reservas" className="btn btn-solido">
            Ver mis reservas
          </Link>

          <Link to="/reservas" className="text-sm text-oro hover:underline">
            Volver a Reservas
          </Link>
        </div>

      </section>
    </main>
  );
}

export default ResultadoPago;