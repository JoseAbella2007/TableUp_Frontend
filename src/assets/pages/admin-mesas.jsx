import { useEffect, useState } from "react";
import Encabezado from "../components/common/encabezado";
import TablaMesas from "../components/admin/tabla-mesas";
import ModalMesa from "../components/admin/modal-mesa";
import { listarMesas, crearMesa, editarMesa, cambiarEstadoMesa, eliminarMesa } from "../service/mesasService";
import { analizarError } from "../utils/errores";
import { avisoExito, confirmar, mostrarError } from "../utils/alertas";
import { textoZona } from "../data/mesas";

// Para buscar sin importar mayúsculas ni tildes.
const normalizar = (texto) =>
  texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

const AdminMesas = () => {
  const [mesas, setMesas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [modal, setModal] = useState(null); // null = cerrado · { mesa: null } = nueva · { mesa } = editar
  const [procesandoId, setProcesandoId] = useState(null);

  // Pide las mesas a la API. Se usa al entrar, al reintentar y cuando una mesa ya no existe.
  const traerMesas = () =>
    listarMesas()
      .then((datos) => {
        setMesas(datos);
        setErrorCarga(null);
      })
      .catch((error) => setErrorCarga(analizarError(error)))
      .finally(() => setCargando(false));

  useEffect(() => {
    traerMesas();
  }, []);

  const recargar = () => {
    setCargando(true);
    setErrorCarga(null);
    traerMesas();
  };

  // Si la mesa ya no existe (404): avisa y actualiza la tabla.
  const manejarError = async (error, accion, reintentar) => {
    const info = analizarError(error, accion);
    if (info.estado === 401) return; // api.js ya cerró la sesión y mandó al login
    await mostrarError(info, reintentar);
    if (info.estado === 404) recargar();
  };

  // ----- Crear y editar -----
  const guardarMesa = async (datos) => {
    const editando = Boolean(modal?.mesa);
    try {
      if (editando) {
        const actualizada = await editarMesa(modal.mesa._id, datos);
        setMesas((lista) => lista.map((m) => (m._id === actualizada._id ? actualizada : m)));
      } else {
        const nueva = await crearMesa(datos);
        setMesas((lista) => [...lista, nueva]);
      }
      setModal(null);
      avisoExito(editando ? "Mesa actualizada correctamente" : "Mesa creada correctamente");
    } catch (error) {
      const info = analizarError(error, "guardar");
      // 400 y 409 se muestran dentro del formulario
      if (info.estado === 400 || info.estado === 409) throw info;
      if (info.estado === 404) setModal(null);
      await manejarError(error, "guardar", () => guardarMesa(datos));
    }
  };

  // ----- Activar / desactivar -----
  const cambiarEstado = async (mesa) => {
    const accion = mesa.activa ? "Desactivar" : "Activar";
    const ok = await confirmar({
      titulo: `¿${accion} la ${mesa.nombre}?`,
      texto: mesa.activa
        ? "Mientras esté inactiva no se va a poder reservar."
        : "Va a volver a estar disponible para reservas.",
      boton: `Sí, ${accion.toLowerCase()}`,
    });
    if (!ok) return;

    setProcesandoId(mesa._id);
    try {
      const actualizada = await cambiarEstadoMesa(mesa._id, !mesa.activa);
      setMesas((lista) => lista.map((m) => (m._id === actualizada._id ? actualizada : m)));
      avisoExito(actualizada.activa ? "Mesa activada correctamente" : "Mesa desactivada correctamente");
    } catch (error) {
      await manejarError(error, "estado", () => cambiarEstado(mesa));
    } finally {
      setProcesandoId(null);
    }
  };

  // ----- Eliminar -----
  const eliminar = async (mesa) => {
    const ok = await confirmar({
      titulo: `¿Eliminar la ${mesa.nombre}?`,
      texto: `Se va a borrar "${mesa.nombre}" de forma permanente.`,
      boton: "Sí, eliminar",
    });
    if (!ok) return;

    setProcesandoId(mesa._id);
    try {
      await eliminarMesa(mesa._id);
      setMesas((lista) => lista.filter((m) => m._id !== mesa._id));
      avisoExito("Mesa eliminada correctamente");
    } catch (error) {
      await manejarError(error, "eliminar", () => eliminar(mesa));
    } finally {
      setProcesandoId(null);
    }
  };

  // ----- Buscador -----
  const termino = normalizar(busqueda.trim());
  const mesasFiltradas = termino
    ? mesas.filter((m) => normalizar(`${m.nombre} ${textoZona(m.zona)}`).includes(termino))
    : mesas;

  const botonNueva = (
    <button type="button" onClick={() => setModal({ mesa: null })} className="btn btn-solido">
      <i className="fa-solid fa-plus" aria-hidden="true"></i> Nueva mesa
    </button>
  );

  return (
    <section className="tema-oscuro min-h-[70vh] px-4 py-16 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <Encabezado
          etiqueta="Panel de administración"
          titulo="Mesas del salón,"
          destacado="a tu medida."
          bajada="Creá, editá, activá o desactivá las mesas. Solo las mesas activas aparecen para reservar."
        />

        {cargando && (
          <div role="status" aria-live="polite" className="mt-12 flex items-center gap-3 text-suave">
            <span className="size-6 animate-spin rounded-full border-2 border-oro/30 border-t-oro"></span>
            Cargando mesas…
          </div>
        )}

        {!cargando && errorCarga && (
          <div role="alert" className="mt-12 border border-[#e07a6a]/50 bg-[#e07a6a]/10 p-6">
            <p className="font-display text-2xl">{errorCarga.titulo}</p>
            <p className="mt-1 text-suave">{errorCarga.mensaje}</p>
            {errorCarga.reintentable && (
              <button type="button" onClick={recargar} className="btn mt-5">
                <i className="fa-solid fa-rotate-right" aria-hidden="true"></i> Reintentar
              </button>
            )}
          </div>
        )}

        {!cargando && !errorCarga && mesas.length === 0 && (
          <div className="mt-12 border border-dashed border-oro/40 p-10 text-center">
            <p className="font-display text-3xl">Todavía no hay mesas cargadas</p>
            <p className="mt-2 text-suave">Creá la primera para que se pueda empezar a reservar.</p>
            <div className="mt-6">{botonNueva}</div>
          </div>
        )}

        {!cargando && !errorCarga && mesas.length > 0 && (
          <>
            <div className="mt-12 mb-6 flex flex-wrap items-center justify-between gap-4">
              <div className="relative w-full sm:max-w-sm">
                <label htmlFor="buscar-mesa" className="sr-only">
                  Buscar por nombre o zona
                </label>
                <i
                  className="fa-solid fa-magnifying-glass pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-oro"
                  aria-hidden="true"
                ></i>
                <input
                  id="buscar-mesa"
                  type="search"
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  placeholder="Buscar por nombre o zona"
                  className="w-full border border-oro/30 bg-onix-claro py-2.5 pr-3 pl-10 outline-none focus:border-oro"
                />
              </div>
              {botonNueva}
            </div>

            <p className="mb-3 text-sm text-suave" aria-live="polite">
              {mesasFiltradas.length} de {mesas.length} {mesas.length === 1 ? "mesa" : "mesas"}
            </p>

            {mesasFiltradas.length > 0 ? (
              <TablaMesas
                mesas={mesasFiltradas}
                procesandoId={procesandoId}
                onEditar={(mesa) => setModal({ mesa })}
                onCambiarEstado={cambiarEstado}
                onEliminar={eliminar}
              />
            ) : (
              <p className="border border-oro/30 p-8 text-center text-suave">
                Ninguna mesa coincide con “{busqueda}”.
              </p>
            )}
          </>
        )}
      </div>

      {modal && (
        <ModalMesa
          key={modal.mesa?._id ?? "nueva"}
          mesa={modal.mesa}
          mesas={mesas}
          onGuardar={guardarMesa}
          onCerrar={() => setModal(null)}
        />
      )}
    </section>
  );
};

export default AdminMesas;
