import { useEffect, useState } from "react";

import Encabezado from "../components/common/encabezado";
import EstadoError from "../components/common/estado-error";
import ModalReserva from "../components/admin/modal-reserva";

import {
  obtenerEstadoReserva,
  obtenerEstadoSena,
} from "../utils/estadoReserva";

import {
  listarReservasAdmin,
  editarReservaAdmin,
  eliminarReservaAdmin,
} from "../service/adminReservasService";

import { analizarError } from "../utils/errores";
import {
  avisoExito,
  confirmar,
  mostrarError,
} from "../utils/alertas";

// ==========================================
// FUNCIONES AUXILIARES
// ==========================================

const obtenerLista = (respuesta) => {
  if (Array.isArray(respuesta)) return respuesta;
  if (Array.isArray(respuesta?.reservas)) return respuesta.reservas;
  if (Array.isArray(respuesta?.data)) return respuesta.data;
  return [];
};

const mostrarCliente = (reserva) => {
  const usuario = reserva.usuario || reserva.cliente;

  if (typeof usuario === "string") return usuario;

  if (usuario) {
    const nombre = [usuario.nombre, usuario.apellido]
      .filter(Boolean)
      .join(" ");

    return nombre || usuario.correo || usuario.email || "Sin nombre";
  }

  return "Sin asignar";
};

const mostrarMesa = (reserva) => {
  const mesa = reserva.mesa || reserva.mesaId;

  if (!mesa) return "Sin asignar";

  if (typeof mesa === "string") return mesa;

  return mesa.nombre || "Sin asignar";
};

const mostrarFecha = (fecha) => {
  if (!fecha) return "—";

  const valor = String(fecha).slice(0, 10);
  const partes = valor.split("-");

  if (partes.length !== 3) return valor;

  return `${partes[2]}/${partes[1]}/${partes[0]}`;
};

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

function AdminReservas() {
  const [reservas, setReservas] = useState([]);
  const [fecha, setFecha] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("");
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState(null);

  const [reservaEditar, setReservaEditar] = useState(null);
  const [procesandoId, setProcesandoId] = useState(null);

  // ==========================================
  // OBTENER RESERVAS
  // ==========================================

  const cargarReservas = async () => {
    setCargando(true);
    setErrorCarga(null);

    try {
      const estadoApi =
        filtroEstado === "pendiente" ? "confirmada" : filtroEstado;

      const respuesta = await listarReservasAdmin(fecha, estadoApi);
      let lista = obtenerLista(respuesta);

      if (filtroEstado === "pendiente") {
        lista = lista.filter(
          (reserva) => obtenerEstadoReserva(reserva).tipo === "pendiente"
        );
      } else if (filtroEstado === "confirmada") {
        lista = lista.filter(
          (reserva) => obtenerEstadoReserva(reserva).tipo === "exito"
        );
      }

      setReservas(lista);
    } catch (error) {
      setErrorCarga(analizarError(error));
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    // La carga pone "cargando" en true antes de pedir los datos: es intencional.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    cargarReservas();
  }, [fecha, filtroEstado]); // eslint-disable-line react-hooks/exhaustive-deps

  // ==========================================
  // FILTROS
  // ==========================================

  const limpiarFiltro = () => {
    setFecha("");
    setFiltroEstado("");
  };

  // ==========================================
  // EDITAR RESERVA
  // ==========================================

  const guardarEdicion = async (datos) => {
    try {
      await editarReservaAdmin(reservaEditar._id, datos);

      setReservaEditar(null);

      await cargarReservas();

      avisoExito("Reserva actualizada correctamente");
    } catch (error) {
      const info = analizarError(error, "guardar");

      // El modal muestra los errores de validación
      // y los conflictos de disponibilidad.
      if (info.estado === 400 || info.estado === 409) {
        throw error;
      }

      // Si la reserva ya no existe, actualizamos el listado.
      if (info.estado === 404) {
        setReservaEditar(null);
        await cargarReservas();
      }

      // La sesión vencida ya la maneja api.js.
      if (info.estado !== 401) {
        await mostrarError(info);
      }

      throw error;
    }
  };

  // ==========================================
  // ELIMINAR RESERVA
  // ==========================================

  const eliminarReserva = async (reserva) => {
    if (procesandoId !== null) return;

    const confirmado = await confirmar({
      titulo: "¿Eliminar esta reserva?",
      texto: "La reserva se eliminará permanentemente.",
      boton: "Sí, eliminar",
    });

    if (!confirmado) return;

    setProcesandoId(reserva._id);

    try {
      await eliminarReservaAdmin(reserva._id);

      // Actualizar la tabla sin recargar la página.
      setReservas((actuales) =>
        actuales.filter((item) => item._id !== reserva._id)
      );

      avisoExito("Reserva eliminada correctamente");
    } catch (error) {
      const info = analizarError(error, "eliminar");

      if (info.estado !== 401) {
        await mostrarError(info);
      }

      if (info.estado === 404) {
        await cargarReservas();
      }
    } finally {
      setProcesandoId(null);
    }
  };

  // ==========================================
  // ORDENAR RESERVAS
  // ==========================================

  const reservasOrdenadas = [...reservas].sort((a, b) => {
    const fechaA = `${String(a.fecha).slice(0, 10)}T${a.horario}`;
    const fechaB = `${String(b.fecha).slice(0, 10)}T${b.horario}`;

    return fechaB.localeCompare(fechaA);
  });

  // ==========================================
  // VISTA
  // ==========================================

  return (
    <section className="tema-oscuro min-h-[70vh] px-4 py-16 lg:py-20">
      <div className="mx-auto max-w-6xl">

        <Encabezado
          etiqueta="Panel de administración"
          titulo="Gestión de"
          destacado="reservas."
          bajada="Consultá, modificá y administrá las reservas del restaurante."
        />

        {/* ======================================
            FILTROS
        ====================================== */}

        <div className="mt-12 mb-8 flex flex-wrap items-end gap-4">

          <div className="flex flex-col gap-2">
            <label
              htmlFor="filtro-fecha"
              className="text-sm text-suave"
            >
              Filtrar por fecha
            </label>

            <input
              id="filtro-fecha"
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              disabled={cargando}
              className="rounded border border-oro/30 bg-onix-claro px-4 py-2.5 text-white outline-none focus:border-oro"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="filtro-estado"
              className="text-sm text-suave"
            >
              Filtrar por estado
            </label>

            <select
              id="filtro-estado"
              value={filtroEstado}
              onChange={(e) => setFiltroEstado(e.target.value)}
              disabled={cargando}
              className="rounded border border-oro/30 bg-onix-claro px-4 py-2.5 text-white outline-none focus:border-oro"
            >
              <option value="">Todas las reservas</option>
              <option value="confirmada">Confirmadas</option>
              <option value="pendiente">Pendientes de pago</option>
              <option value="cancelada">Canceladas</option>
            </select>
          </div>

          <button
            type="button"
            onClick={limpiarFiltro}
            disabled={(!fecha && !filtroEstado) || cargando}
            className="btn btn-solido disabled:cursor-not-allowed disabled:opacity-40"
          >
            Limpiar filtro
          </button>

          <button
            type="button"
            onClick={cargarReservas}
            disabled={cargando}
            className="rounded border border-oro/40 px-4 py-2.5 text-oro hover:bg-oro/10 disabled:opacity-40"
          >
            <i
              className="fa-solid fa-rotate-right mr-2"
              aria-hidden="true"
            ></i>
            Actualizar
          </button>

        </div>

        {/* ======================================
            ESTADO DE CARGA
        ====================================== */}

        {cargando && (
          <div
            role="status"
            aria-live="polite"
            className="mt-10 flex items-center gap-3 text-suave"
          >
            <span className="size-6 animate-spin rounded-full border-2 border-oro/30 border-t-oro"></span>
            Cargando reservas...
          </div>
        )}

        {/* ======================================
            ERRORES
        ====================================== */}

        {!cargando && errorCarga && (
          <EstadoError
            info={errorCarga}
            onReintentar={cargarReservas}
          />
        )}

        {/* ======================================
            SIN RESERVAS
        ====================================== */}

        {!cargando && !errorCarga && reservas.length === 0 && (
          <div className="border border-oro/30 p-10 text-center">

            <i
              className="fa-regular fa-calendar-xmark mb-4 text-4xl text-oro"
              aria-hidden="true"
            ></i>

            <h2 className="font-display text-2xl">
              No hay reservas para mostrar
            </h2>

            <p className="mt-3 text-suave">
              {fecha || filtroEstado
                ? "No encontramos reservas para los filtros seleccionados."
                : "Todavía no hay reservas registradas."}
            </p>

          </div>
        )}

        {/* ======================================
            TABLA DE RESERVAS
        ====================================== */}

        {!cargando && !errorCarga && reservas.length > 0 && (
          <>
            <p
              className="mb-4 text-sm text-suave"
              aria-live="polite"
            >
              {reservas.length}{" "}
              {reservas.length === 1
                ? "reserva encontrada"
                : "reservas encontradas"}
            </p>

            <div className="overflow-x-auto rounded border border-oro/30">

              <table className="w-full min-w-[850px] text-left text-sm">

                <thead className="bg-onix-claro text-oro">
                  <tr>
                    <th scope="col" className="px-4 py-4">
                      Cliente
                    </th>

                    <th scope="col" className="px-4 py-4">
                      Mesa
                    </th>

                    <th scope="col" className="px-4 py-4">
                      Fecha
                    </th>

                    <th scope="col" className="px-4 py-4">
                      Horario
                    </th>

                    <th scope="col" className="px-4 py-4">
                      Comensales
                    </th>

                    <th scope="col" className="px-4 py-4">
                      Estado
                    </th>

                    <th scope="col" className="px-4 py-4">
                      Pago de seña
                    </th>

                    <th
                      scope="col"
                      className="px-4 py-4 text-center"
                    >
                      Acciones
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {reservasOrdenadas.map((reserva) => {
                    const estado = obtenerEstadoReserva(reserva);

                    return (
                      <tr
                        key={reserva._id}
                        className="border-t border-oro/20 transition-colors hover:bg-oro/5"
                      >

                        {/* CLIENTE */}
                        <td className="px-4 py-4">
                          {mostrarCliente(reserva)}
                        </td>

                        {/* MESA */}
                        <td className="px-4 py-4">
                          {mostrarMesa(reserva)}
                        </td>

                        {/* FECHA */}
                        <td className="px-4 py-4">
                          {mostrarFecha(reserva.fecha)}
                        </td>

                        {/* HORARIO */}
                        <td className="px-4 py-4">
                          {reserva.horario}
                        </td>

                        {/* COMENSALES */}
                        <td className="px-4 py-4">
                          {reserva.comensales}
                        </td>

                        {/* ESTADO */}
                        <td className="px-4 py-4">
                          <span
                            className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                              estado.tipo === "error"
                                ? "bg-red-500/15 text-red-400"
                                : estado.tipo === "pendiente"
                                ? "bg-amber-500/15 text-amber-400"
                                : estado.tipo === "exito"
                                ? "bg-green-500/15 text-green-400"
                                : "bg-gray-500/15 text-gray-400"
                            }`}
                          >
                            {estado.texto}
                          </span>
                        </td>

                        {/* ESTADO DEL PAGO */}
                        <td className="px-4 py-4">
                          <span
                            className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                              reserva.sena?.estado === "pagada"
                                ? "bg-green-500/15 text-green-400"
                                : reserva.sena?.estado === "pendiente"
                                ? "bg-amber-500/15 text-amber-400"
                                : reserva.sena?.estado === "vencida"
                                ? "bg-red-500/15 text-red-400"
                                : "bg-gray-500/15 text-gray-400"
                            }`}
                          >
                            {obtenerEstadoSena(reserva)}
                          </span>
                          {/* Seña pagada tarde, con la mesa ya ocupada: hay que devolverla */}
                          {reserva.sena?.aDevolver && (
                            <span className="mt-1 block text-xs font-semibold text-red-400">
                              Devolver seña
                            </span>
                          )}
                        </td>

                        {/* ACCIONES */}
                        <td className="px-4 py-4">
                          <div className="flex justify-center gap-3">

                            {/* EDITAR */}
                            <button
                              type="button"
                              onClick={() =>
                                setReservaEditar(reserva)
                              }
                              disabled={procesandoId !== null}
                              className="rounded border border-oro/40 px-3 py-2 text-oro hover:bg-oro/10 disabled:cursor-not-allowed disabled:opacity-40"
                              title="Editar reserva"
                              aria-label="Editar reserva"
                            >
                              <i
                                className="fa-solid fa-pen"
                                aria-hidden="true"
                              ></i>
                            </button>

                            {/* ELIMINAR */}
                            <button
                              type="button"
                              onClick={() =>
                                eliminarReserva(reserva)
                              }
                              disabled={procesandoId !== null}
                              className="rounded border border-red-500/40 px-3 py-2 text-red-400 hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-40"
                              title="Eliminar reserva"
                              aria-label="Eliminar reserva"
                            >
                              {procesandoId === reserva._id ? (
                                <i
                                  className="fa-solid fa-spinner fa-spin"
                                  aria-hidden="true"
                                ></i>
                              ) : (
                                <i
                                  className="fa-solid fa-trash"
                                  aria-hidden="true"
                                ></i>
                              )}
                            </button>

                          </div>
                        </td>

                      </tr>
                    );
                  })}
                </tbody>

              </table>

            </div>
          </>
        )}

      </div>

      {/* ======================================
          MODAL DE EDICIÓN
      ====================================== */}

      {reservaEditar && (
        <ModalReserva
          key={reservaEditar._id}
          reserva={reservaEditar}
          onGuardar={guardarEdicion}
          onCerrar={() => setReservaEditar(null)}
        />
      )}

    </section>
  );
}

export default AdminReservas;