
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { obtenerMisReservas } from "../services/reservasService";

function MisReservas() {
  const [reservas, setReservas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // Integración temporal hasta conectar el login del equipo.
  const token = sessionStorage.getItem("token");

  useEffect(() => {
    const cargarReservas = async () => {
      if (!token) {
        setError("Debés iniciar sesión para ver tus reservas.");
        setCargando(false);
        return;
      }

      try {
        const datos = await obtenerMisReservas(token);
        setReservas(datos.reservas || []);
      } catch (error) {
        setError(
          error.response?.data?.mensaje ||
            "No se pudieron cargar tus reservas."
        );
      } finally {
        setCargando(false);
      }
    };

    cargarReservas();
  }, [token]);

  return (
    <main className="min-h-screen bg-stone-50 px-4 py-10">
      <section className="mx-auto max-w-5xl">
        <h1 className="mb-3 text-3xl font-bold text-[#742b40]">
          Mis reservas
        </h1>

        <p className="mb-8 text-gray-600">
          Consultá tus reservas en TableUp.
        </p>

        {cargando && <p>Cargando reservas...</p>}

        {error && (
          <p role="alert" className="rounded-lg bg-red-50 p-4 text-red-700">
            {error}
          </p>
        )}

        {!cargando && !error && reservas.length === 0 && (
          <div className="rounded-xl bg-white p-6 shadow">
            <p>Todavía no tenés reservas.</p>
            <Link to="/" className="mt-3 inline-block text-[#742b40] underline">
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
                <h2 className="mb-3 text-xl font-semibold text-[#742b40]">
                  Reserva
                </h2>
                <p>Fecha: {reserva.fecha}</p>
                <p>Horario: {reserva.horario}</p>
                <p>Comensales: {reserva.comensales}</p>
                <p>Estado: {reserva.estado}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default MisReservas;
