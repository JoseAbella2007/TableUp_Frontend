
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

import { useAuth } from "../assets/context/AuthContext";
import {
  obtenerMisReservas,
  cancelarReserva,
} from "../services/reservasService";

function MisReservas() {
  const [reservas, setReservas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [cancelandoId, setCancelandoId] = useState(null);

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
              to="/"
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
                      reserva.estado === "confirmada"
                        ? "bg-green-100 text-green-800"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {reserva.estado}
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
              </article>
            ))}
          </div>
        )}

        <div className="mt-8">
          <Link
            to="/"
            className="font-medium text-[#742b40] underline"
          >
            Volver al inicio
          </Link>
        </div>
      </section>
    </main>
  );
}

export default MisReservas;
