import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import {
  obtenerEstadoReserva,
  obtenerEstadoSena,
} from "../utils/estadoReserva";

import { useAuth } from "../context/AuthContext";
import {
  obtenerMisReservas,
  cancelarReserva,
} from "../service/reservasService";
import ModalResena from "../components/resenas/modal-resena";
import { obtenerMisResenas } from "../service/resenasService";
import { avisoExito } from "../utils/alertas";

// Una reserva está cumplida cuando su fecha y horario (hora de Argentina) ya pasaron.
const estaCumplida = (reserva) =>
  new Date(`${reserva.fecha}T${reserva.horario}:00-03:00`).getTime() <= Date.now();

function MisReservas() {
  const [reservas, setReservas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [cancelandoId, setCancelandoId] = useState(null);
  const [resenadas, setResenadas] = useState([]); // ids de reservas que ya tienen reseña
  const [reservaAResenar, setReservaAResenar] = useState(null);

  // El token sale del contexto de sesión (la ruta ya está protegida con RutaPrivada).
  const { token } = useAuth();

  useEffect(() => {
    let activo = true;

    const cargarReservas = async () => {
      if (!token) {
        setError("Debés iniciar sesión para ver tus reservas.");
        setCargando(false);
        return;
      }

      try {
        const datos = await obtenerMisReservas(token);

        if (activo) {
          setReservas(datos.reservas || []);
          setError("");
        }
      } catch (err) {
        if (activo) {
          setError(
            err.response?.data?.mensaje ||
              "No se pudieron cargar tus reservas."
          );
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    };

    cargarReservas();

    // Qué reservas ya tienen reseña (si falla, simplemente no se muestran como reseñadas).
    if (token) {
      obtenerMisResenas()
        .then((ids) => activo && setResenadas(ids))
        .catch(() => {});
    }

    return () => {
      activo = false;
    };
  }, [token]);

  const manejarCancelacion = async (id) => {
    if (cancelandoId) return;

    const confirmacion = await Swal.fire({
      title: "¿Cancelar reserva?",
      text: "¿Estás seguro de que querés cancelar esta reserva?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, cancelar",
      cancelButtonText: "Volver",
      confirmButtonColor: "#742b40",
    });

    if (!confirmacion.isConfirmed) return;

    setCancelandoId(id);

    try {
      await cancelarReserva(id, token);

      setReservas((anteriores) =>
        anteriores.map((reserva) =>
          reserva._id === id
            ? { ...reserva, estado: "cancelada" }
            : reserva
        )
      );

      await Swal.fire({
        title: "¡Reserva cancelada!",
        text: "Tu reserva fue cancelada correctamente.",
        icon: "success",
        confirmButtonColor: "#742b40",
      });
    } catch (err) {
      await Swal.fire({
        title: "No se pudo cancelar",
        text:
          err.response?.data?.mensaje ||
          "Ocurrió un error al cancelar la reserva.",
        icon: "error",
        confirmButtonColor: "#742b40",
      });
    } finally {
      setCancelandoId(null);
    }
  };

  const alEnviarResena = (idReserva, resultado) => {
    setResenadas((ids) => [...ids, idReserva]);
    setReservaAResenar(null);
    if (resultado === "creada") avisoExito("¡Gracias por tu opinión!", "Ya aparece en la página principal.");
    else avisoExito("Esta reserva ya tenía una reseña", "Solo se puede dejar una por reserva.");
  };

  return (
    <main className="min-h-screen bg-stone-50 px-4 py-10">
      <section className="mx-auto max-w-5xl">
        <h1 className="mb-3 text-3xl font-bold text-[#742b40]">
          Mis reservas
        </h1>

        <p className="mb-8 text-gray-600">
          Consultá y administrá tus reservas en TableUp.
        </p>

        {cargando && (
          <p className="text-gray-600">Cargando reservas...</p>
        )}

        {!cargando && error && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 p-4 text-red-700"
          >
            {error}
          </p>
        )}

        {!cargando && !error && reservas.length === 0 && (
          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-gray-600">
              Todavía no tenés reservas.
            </p>

            <Link
              to="/reservas"
              className="mt-4 inline-block font-medium text-[#742b40] underline"
            >
              Ir a Reservas
            </Link>
          </div>
        )}

        {!cargando && !error && reservas.length > 0 && (
          <div className="grid gap-4 md:grid-cols-2">
            {reservas.map((reserva) => (
              <article
                key={reserva._id}
                className="rounded-xl bg-white p-6 shadow"
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h2 className="text-xl font-semibold text-[#742b40]">
                    Reserva
                  </h2>

                  <span
                    className={`rounded-full px-3 py-1 text-sm font-medium ${
                      obtenerEstadoReserva(reserva).tipo === "exito"
                        ? "bg-green-100 text-green-800"
                        : obtenerEstadoReserva(reserva).tipo === "pendiente"
                        ? "bg-amber-100 text-amber-800"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {obtenerEstadoReserva(reserva).texto}
                  </span>
                </div>

                <div className="space-y-2 text-gray-700">
                  <p>
                    <strong>Fecha:</strong> {reserva.fecha}
                  </p>

                  <p>
                    <strong>Horario:</strong> {reserva.horario}
                  </p>

                  <p>
                    <strong>Comensales:</strong> {reserva.comensales}
                  </p>
                </div>

                {reserva.sena?.estado && (
                  <p className="mt-3 text-sm font-medium text-gray-600">
                    {obtenerEstadoSena(reserva)}
                  </p>
                )}

                {reserva.sena?.estado === "pendiente" &&
                  reserva.estado !== "cancelada" && (
                    <Link
                      to={`/pago/resultado?reserva=${reserva._id}`}
                      className="mt-5 mr-3 inline-block rounded-lg bg-amber-100 px-4 py-2 font-medium text-amber-900 hover:bg-amber-200"
                    >
                      Consultar o pagar seña
                    </Link>
                  )}

                {reserva.estado === "confirmada" && (
                  <button
                    type="button"
                    disabled={cancelandoId !== null}
                    onClick={() => manejarCancelacion(reserva._id)}
                    className="mt-5 rounded-lg bg-[#742b40] px-4 py-2 text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {cancelandoId === reserva._id
                      ? "Cancelando..."
                      : "Cancelar reserva"}
                  </button>
                )}

                {reserva.estado === "confirmada" &&
                  (!reserva.sena?.estado || reserva.sena.estado === "pagada") &&
                  estaCumplida(reserva) && (
                  resenadas.includes(reserva._id) ? (
                    <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-sm text-amber-800">
                      <i className="fa-solid fa-star" aria-hidden="true"></i> Reseña enviada
                    </p>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setReservaAResenar(reserva)}
                      className="mt-5 ml-0 inline-flex items-center gap-2 rounded-lg border border-[#a8843a] px-4 py-2 text-[#7a5d22] transition hover:bg-[#a8843a] hover:text-white sm:ml-3"
                    >
                      <i className="fa-regular fa-star" aria-hidden="true"></i> Dejar reseña
                    </button>
                  )
                )}
              </article>
            ))}
          </div>
        )}

        <div className="mt-8">
          <Link
            to="/"
            className="group inline-flex items-center gap-2.5 border border-[#a58544] px-5 py-2.5 text-xs tracking-[0.22em] text-[#742b40] uppercase transition-colors hover:bg-[#a58544] hover:text-white"
          >
            <i className="fa-solid fa-arrow-left transition-transform group-hover:-translate-x-1" aria-hidden="true"></i>
            Volver al inicio
          </Link>
        </div>
      </section>

      {reservaAResenar && (
        <ModalResena
          reserva={reservaAResenar}
          onCerrar={() => setReservaAResenar(null)}
          onEnviada={alEnviarResena}
        />
      )}
    </main>
  );
}

export default MisReservas;
