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

// =========================================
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
      const respuesta = await listarReservasAdmin(fecha);
      setReservas(obtenerLista(respuesta));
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
  }, [fecha]); // eslint-disable-line react-hooks/exhaustive-deps

  // ==========================================
  // FILTROS
  // ========================================== 
  const limpiarFiltro = () => {
    setFecha("");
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
  // PIEZAS COMPARTIDAS ENTRE LA TABLA Y LAS TARJETAS
  // ==========================================

  const renderEstado = (reserva) => {
    const estado = obtenerEstadoReserva(reserva); 
    return (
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
    );
  };

  const renderSena = (reserva) => (
    <>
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
    </>
  );

  // conTexto = true en las tarjetas (botones grandes con texto, más fáciles de tocar)
  const renderAcciones = (reserva, contenedor, conTexto = false) => (
    <div className={contenedor}>
      {/* EDITAR */}
      <button
        type="button"
        onClick={() => setReservaEditar(reserva)}
        disabled={procesandoId !== null}
        className="flex min-h-11 items-center justify-center gap-2 rounded border border-oro/40 px-3 py-2 text-oro hover:bg-oro/10 disabled:cursor-not-allowed disabled:opacity-40"
        title="Editar reserva"
        aria-label="Editar reserva"
      >
        <i className="fa-solid fa-pen" aria-hidden="true"></i>
        {conTexto && <span className="text-sm">Editar</span>}
      </button> 
      {/* ELIMINAR */}
      <button
        type="button"
        onClick={() => eliminarReserva(reserva)}
        disabled={procesandoId !== null}
        className="flex min-h-11 items-center justify-center gap-2 rounded border border-red-500/40 px-3 py-2 text-red-400 hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-40"
        title="Eliminar reserva"
        aria-label="Eliminar reserva"
      >
        {procesandoId === reserva._id ? (
          <i className="fa-solid fa-spinner fa-spin" aria-hidden="true"></i>
        ) : (
          <i className="fa-solid fa-trash" aria-hidden="true"></i>
        )}
        {conTexto && <span className="text-sm">Eliminar</span>}
      </button>
    </div>
  );
  // ==========================================
  // VISTA
  // ==========================================
  return (
    <section className="tema-oscuro min-h-[70vh] px-4 py-10 sm:py-16 lg:py-20">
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
        <div className="mt-8 mb-6 flex flex-col gap-4 sm:mt-12 sm:mb-8 sm:flex-row sm:flex-wrap sm:items-end">
          <div className="flex flex-col gap-2 sm:w-auto">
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
              className="w-full rounded border border-oro/30 bg-onix-claro px-4 py-2.5 text-base text-white outline-none focus:border-oro sm:w-auto sm:text-sm"
            />
          </div> 
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <button
              type="button"
              onClick={limpiarFiltro}
              disabled={!fecha || cargando}
              className="btn btn-solido flex-1 whitespace-nowrap sm:flex-none disabled:cursor-not-allowed disabled:opacity-40"
            >
              Limpiar filtro
            </button>

            <button
              type="button"
              onClick={cargarReservas}
              disabled={cargando}
              className="flex-1 whitespace-nowrap rounded border border-oro/40 px-4 py-2.5 text-oro hover:bg-oro/10 sm:flex-none disabled:opacity-40"
            >
              <i
                className="fa-solid fa-rotate-right mr-2"
                aria-hidden="true"
              ></i>
              Actualizar
            </button>
          </div> 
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
          <div className="border border-oro/30 p-6 text-center sm:p-10">

            <i
              className="fa-regular fa-calendar-xmark mb-4 text-4xl text-oro"
              aria-hidden="true"
            ></i> 
            <h2 className="font-display text-xl sm:text-2xl">
              No hay reservas para mostrar
            </h2>

            <p className="mt-3 text-suave">
              {fecha
                ? "No encontramos reservas para la fecha seleccionada."
                : "Todavía no hay reservas registradas."}
            </p> 
          </div>
        )}

        {/* ======================================
            LISTADO DE RESERVAS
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

            {/* ---------- TARJETAS: celular y tablet ---------- */}
            <ul className="grid gap-4 md:grid-cols-2 lg:hidden">
              {reservasOrdenadas.map((reserva) => (
                <li
                  key={reserva._id}
                  className="flex min-w-0 flex-col gap-4 rounded border border-oro/30 p-4"
                >
                  {/* Cabecera: cliente y mesa */}
                  <div className="min-w-0">
                    <p className="break-words font-medium">
                      {mostrarCliente(reserva)}
                    </p>
                    <p className="text-sm text-suave">
                      {mostrarMesa(reserva)}
                    </p>
                  </div> 
                  {/* Datos */}
                  <dl className="grid grid-cols-3 gap-3 text-sm">
                    <div>
                      <dt className="text-xs text-suave">Fecha</dt>
                      <dd>{mostrarFecha(reserva.fecha)}</dd>
                    </div>

                    <div>
                      <dt className="text-xs text-suave">Horario</dt>
                      <dd>{reserva.horario}</dd>
                    </div> 
                    <div>
                      <dt className="text-xs text-suave">Comensales</dt>
                      <dd>{reserva.comensales}</dd>
                    </div>
                  </dl>

                  {/* Estados */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="mb-1 text-xs text-suave">Estado</p>
                      {renderEstado(reserva)}
                    </div> 
                    <div>
                      <p className="mb-1 text-xs text-suave">Pago de seña</p>
                      {renderSena(reserva)}
                    </div>
                  </div>

                  {/* Acciones */}
                  {renderAcciones(reserva, "mt-auto grid grid-cols-2 gap-3", true)}
                </li>
              ))}
            </ul> 
            {/* ---------- TABLA: escritorio ---------- */}
            <div className="hidden overflow-x-auto rounded border border-oro/30 lg:block">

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
                  {reservasOrdenadas.map((reserva) => (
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
                        {renderEstado(reserva)}
                      </td>

                      {/* ESTADO DEL PAGO */}
                      <td className="px-4 py-4">
                        {renderSena(reserva)}
                      </td> 
                      {/* ACCIONES */}
                      <td className="px-4 py-4">
                        {renderAcciones(reserva, "flex justify-center gap-3")}
                      </td>

                    </tr>
                  ))}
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