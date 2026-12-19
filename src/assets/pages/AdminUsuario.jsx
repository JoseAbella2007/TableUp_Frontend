import { useEffect, useState } from "react";
import {
obtenerUsuarios,
actualizarUsuario,
cambiarEstadoUsuario,
eliminarUsuario,
} from "../service/usuarios";
import { useAuth } from "../context/AuthContext";

const AdminUsuarios = () => {
const { usuario: usuarioLogueado } = useAuth();

  // Usuarios y paginación
const [usuarios, setUsuarios] = useState([]);
const [paginacion, setPaginacion] = useState(null);
const [pagina, setPagina] = useState(1);
const [busqueda, setBusqueda] = useState("");

  // Estados generales
const [cargando, setCargando] = useState(true);
const [error, setError] = useState("");
const [mensajeExito, setMensajeExito] = useState("");

  // Edición
const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);
const [datosEdicion, setDatosEdicion] = useState({
    nombre: "",
    correo: "",
    rol: "usuario",
});
const [errores, setErrores] = useState({});
const [guardando, setGuardando] = useState(false);

  // Suspender / reactivar
const [usuarioProcesando, setUsuarioProcesando] = useState(null);
const [usuarioACambiar, setUsuarioACambiar] = useState(null);

  // Eliminar
const [usuarioAEliminar, setUsuarioAEliminar] = useState(null);
const [eliminando, setEliminando] = useState(false);

  // Comprobar si es la cuenta del administrador logueado
const esMiCuenta = (usuario) => {
    const idLogueado = usuarioLogueado?.id ?? usuarioLogueado?._id;

    return (
    idLogueado &&
    String(idLogueado) === String(usuario._id)
    );
};

  // Mensajes legibles para errores del backend
const obtenerMensajeError = (error, accion = "realizar esta acción") => {
    const estado = error.response?.status;
    const mensajeBackend = error.response?.data?.mensaje;

    switch (estado) {
    case 400:
        return mensajeBackend || "Los datos enviados no son válidos.";

    case 401:
        return "Tu sesión expiró. Iniciá sesión nuevamente.";

    case 403:
        return mensajeBackend || "No tenés permisos para realizar esta acción.";

    case 404:
        return mensajeBackend || "El usuario solicitado no existe.";

    case 409:
        return mensajeBackend || "Ya existe otro usuario registrado con ese correo.";

    case 500:
        return "Ocurrió un error en el servidor. Intentá nuevamente más tarde.";

    default:
        return mensajeBackend ||
        `No se pudo ${accion}. Verificá tu conexión e intentá nuevamente.`;
    }
};

  // Cargar usuarios
const cargarUsuarios = async () => {
    try {
    setCargando(true);
    setError("");

    const respuesta = await obtenerUsuarios(pagina);

    setUsuarios(respuesta.usuarios || []);
    setPaginacion(respuesta.paginacion);
    } catch (error) {
    setError(obtenerMensajeError(error, "cargar los usuarios"));
    } finally {
    setCargando(false);
    }
};

useEffect(() => {
    // La carga pone "cargando" en true antes de pedir los datos: es intencional.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    cargarUsuarios();
}, [pagina]); // eslint-disable-line react-hooks/exhaustive-deps

  // Actualizar listado después de una operación
const actualizarListado = async () => {
    const respuesta = await obtenerUsuarios(pagina);
    const lista = respuesta.usuarios || [];

    // Si se elimina el último usuario de una página,
    // volver a la página anterior.
    if (lista.length === 0 && pagina > 1) {
    setPagina((actual) => actual - 1);
    return;
    }

    setUsuarios(lista);
    setPaginacion(respuesta.paginacion);
};
const usuariosFiltrados = usuarios.filter((usuario) => {
    const termino = busqueda.trim().toLowerCase();

    return (
        usuario.nombre.toLowerCase().includes(termino) ||
        usuario.correo.toLowerCase().includes(termino)
    );
});

  // Abrir modal de edición
const abrirModal = (usuario) => {
    setUsuarioSeleccionado(usuario);

    setDatosEdicion({
    nombre: usuario.nombre,
    correo: usuario.correo,
    rol: usuario.rol,
    });

    setErrores({});
    setMensajeExito("");
};

  // Cerrar modal
const cerrarModal = () => {
    if (guardando) return;

    setUsuarioSeleccionado(null);
    setErrores({});
};

  // Manejar cambios de inputs
const manejarCambio = (e) => {
    const { name, value } = e.target;

    setDatosEdicion((datos) => ({
    ...datos,
    [name]: value,
    }));

    setErrores((anteriores) => ({
    ...anteriores,
    [name]: "",
    general: "",
    }));
};

  // Validar formulario
const validarFormulario = () => {
    const nuevosErrores = {};

    const nombre = datosEdicion.nombre.trim();
    const correo = datosEdicion.correo.trim();

    if (!nombre) {
    nuevosErrores.nombre = "El nombre es obligatorio.";
    } else if (nombre.length < 3 || nombre.length > 100) {
    nuevosErrores.nombre =
        "El nombre debe tener entre 3 y 100 caracteres.";
    }

    if (!correo) {
    nuevosErrores.correo = "El correo es obligatorio.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
    nuevosErrores.correo = "Ingresá un correo válido.";
    }

    if (!["usuario", "administrador"].includes(datosEdicion.rol)) {
    nuevosErrores.rol = "Seleccioná un rol válido.";
    }

    setErrores(nuevosErrores);

    return Object.keys(nuevosErrores).length === 0;
};

  // Guardar edición
const guardarCambios = async (e) => {
    e.preventDefault();

    if (!validarFormulario()) return;

    try {
    setGuardando(true);
    setErrores({});
    setMensajeExito("");

    const respuesta = await actualizarUsuario(
        usuarioSeleccionado._id,
        {
        nombre: datosEdicion.nombre.trim(),
        correo: datosEdicion.correo.trim(),
        rol: datosEdicion.rol,
        }
    );

    await actualizarListado();

    setUsuarioSeleccionado(null);
    setMensajeExito(
        respuesta?.mensaje || "¡Usuario actualizado correctamente!"
    );
    } catch (error) {
    const erroresBackend = error.response?.data?.errores;

    if (erroresBackend?.length) {
        const nuevosErrores = {};

        erroresBackend.forEach((item) => {
        if (item.campo) {
            nuevosErrores[item.campo] = item.mensaje;
        }
        });

        setErrores({
        ...nuevosErrores,
        general: Object.keys(nuevosErrores).length
            ? ""
            : obtenerMensajeError(error, "guardar los cambios"),
        });
    } else {
        setErrores({
        general: obtenerMensajeError(error, "guardar los cambios"),
        });
    }
    } finally {
    setGuardando(false);
    }
};

  // Suspender o reactivar usuario
const manejarCambioEstado = (usuario) => {
if (esMiCuenta(usuario)) return;

setUsuarioACambiar(usuario);
};

const confirmarCambioEstado = async () => {
const usuario = usuarioACambiar;

if (!usuario || esMiCuenta(usuario)) return;

const nuevoEstado =
    usuario.estado === "activo" ? "suspendido" : "activo";

try {
    setUsuarioProcesando(usuario._id);
    setError("");
    setMensajeExito("");

    await cambiarEstadoUsuario(usuario._id, nuevoEstado);

    await actualizarListado();

    setMensajeExito(
    nuevoEstado === "suspendido"
        ? "Usuario suspendido correctamente."
        : "Usuario reactivado correctamente."
    );
} catch (error) {
    setError(obtenerMensajeError(error, "cambiar el estado del usuario"));
} finally {
    setUsuarioACambiar(null);
    setUsuarioProcesando(null);
}
};

  // Abrir confirmación para eliminar
const abrirConfirmacionEliminacion = (usuario) => {
    if (esMiCuenta(usuario)) return;

    setUsuarioAEliminar(usuario);
};

  // Eliminar usuario
const confirmarEliminacion = async () => {
    if (!usuarioAEliminar || esMiCuenta(usuarioAEliminar)) return;

    try {
    setEliminando(true);
    setError("");
    setMensajeExito("");

    await eliminarUsuario(usuarioAEliminar._id);

    setUsuarioAEliminar(null);

    await actualizarListado();

    setMensajeExito("Usuario eliminado correctamente.");
    } catch (error) {
    setError(obtenerMensajeError(error, "eliminar el usuario"));
    } finally {
    setEliminando(false);
    }
};

  // Piezas compartidas entre la tabla y las tarjetas
const renderEstado = (usuario) => (
    <span
    className={`shrink-0 rounded-full px-3 py-1 text-sm inline-block px-4 text-base font-semibold capitalize ${
        usuario.estado === "activo"
        ? "bg-green-100 text-green-700"
        : "bg-red-100 text-red-700"
    }`}
    >
    {usuario.estado}
    </span>
);

const renderAcciones = (usuario, contenedor) => {
    const esUsuarioLogueado = esMiCuenta(usuario);
    const procesando = usuarioProcesando === usuario._id;

    return (
    <div className={contenedor}>
        <button
        type="button"
        onClick={() => abrirModal(usuario)}
        className="btn btn-solido min-h-11 justify-center gap-2 px-2 sm:px-3 text-sm"
        >
        <i className="fa-solid fa-pen" aria-hidden="true"></i> Editar
        </button>

        <button
        type="button"
        onClick={() => manejarCambioEstado(usuario)}
        disabled={esUsuarioLogueado || procesando}
        className="btn min-h-11 justify-center gap-2 px-2 sm:px-3 text-sm border border-oro/40 text-oro-claro hover:bg-oro hover:text-black disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-oro-claro disabled:cursor-not-allowed"
        >
        {procesando
            ? "Procesando..."
            : usuario.estado === "activo"
            ? "Suspender"
            : "Reactivar"}
        </button>

        <button
        type="button"
        onClick={() => abrirConfirmacionEliminacion(usuario)}
        disabled={esUsuarioLogueado || procesando || eliminando}
        className="btn min-h-11 justify-center gap-2 px-2 sm:px-3 text-sm border border-red-400/60 text-red-300 hover:bg-red-600 hover:border-red-600 hover:text-black disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:border-red-400/60 disabled:hover:text-red-300 disabled:cursor-not-allowed"
        >
        <i className="fa-solid fa-trash" aria-hidden="true"></i> Eliminar
        </button>
    </div>
    );
};

return (
    <main className="w-full min-w-0 max-w-full p-4 sm:p-6 min-h-screen bg-[#0F1402] text-marfil">
    <h1 className="text-2xl font-bold mb-6">
        Gestión de usuarios
    </h1>

      {/* Mensaje de éxito */}
    {mensajeExito && (
        <p className="mb-4 rounded-lg bg-green-100 p-3 text-green-800">
        {mensajeExito}
        </p>
    )}

      {/* Error general */}
    {error && (
        <p className="mb-4 rounded-lg bg-red-100 p-3 text-red-700">
        {error}
        </p>
    )}
    {/* Buscador de usuarios */}
<div className="mb-6">
    <label
        htmlFor="buscarUsuario"
        className="block mb-2 font-medium"
    >
        Buscar usuarios
    </label>

    <div className="flex flex-col sm:flex-row gap-3">
        <input
            id="buscarUsuario"
            type="text"
            placeholder="Buscar por nombre o correo..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value.toLowerCase())}
            maxLength={50}
            className="w-full max-w-md border border-[#7a5c22] bg-[#161d1a] text-[#FFFFFF] p-3 outline-none focus:ring-2 focus:ring-[#7a5c22] placeholder:text-[#FFFFFF] rounded-none"
        />

        <button
            type="button"
            onClick={() => setBusqueda("")}
            disabled={!busqueda}
            className="btn border border-oro/40 text-marfil hover:bg-oro/10 disabled:opacity-40 disabled:cursor-not-allowed"
        >
            Limpiar
        </button>
    </div>
</div>

      {/* Tabla */}
    {cargando ? (
        <p className="text-center p-6">
        Cargando usuarios...
        </p>
    ) : (
        <>
          {/* Tarjetas: celular y tablet */}
        {usuariosFiltrados.length === 0 ? (
            <p className="lg:hidden rounded-xl border border-oro-claro p-6 text-center">
            No hay usuarios registrados.
            </p>
        ) : (
            <ul className="lg:hidden grid gap-3 md:grid-cols-2">
            {usuariosFiltrados.map((usuario) => (
                <li
                key={usuario._id}
                className="min-w-0 rounded-xl border-b-2 border-oro-claro p-4 flex flex-col gap-3"
                >
                <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                    <p className="font-medium break-words">
                        {usuario.nombre}
                        {esMiCuenta(usuario) && (
                        <span className="ml-2 text-xs text-gray-400">
                            (Tu cuenta)
                        </span>
                        )}
                    </p>
                    <p className="text-sm break-all">{usuario.correo}</p>
                    <p className="text-base font-semibold capitalize text-oro-claro">
                        {usuario.rol}
                    </p>
                    </div>
                    {renderEstado(usuario)}
                </div>

                {renderAcciones(usuario, "mt-auto grid grid-cols-3 gap-2")}
                </li>
            ))}
            </ul>
        )}

          {/* Tabla: escritorio */}
        <div className="hidden lg:block w-full max-w-full overflow-hidden rounded-xl border border-white/10">
            <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[850px] text-left border-collapse">
                <thead className="bg-black/20 [&_th]:border-b [&_th]:border-oro-claro">
                <tr className="border-b border-oro-claro">
                    <th className="p-3 whitespace-nowrap">Nombre</th>
                    <th className="p-3 whitespace-nowrap">Correo</th>
                    <th className="p-3 whitespace-nowrap">Rol</th>
                    <th className="p-3 whitespace-nowrap">Estado</th>
                    <th className="p-3 whitespace-nowrap text-center">Acciones</th>
                </tr>
                </thead>

                <tbody>
                {usuariosFiltrados.length === 0 ? (
                    <tr>
                    <td colSpan="5" className="p-6 text-center">
                        No hay usuarios registrados.
                    </td>
                    </tr>
                ) : (
                    usuariosFiltrados.map((usuario) => {
                    const esUsuarioLogueado = esMiCuenta(usuario);

                    return (
                        <tr
                        key={usuario._id}
                        className="hover:bg-white/5 [&>td]:border-b [&>td]:border-oro-claro"
                        >
                        <td className="p-3 whitespace-nowrap">
                            {usuario.nombre}

                            {esUsuarioLogueado && (
                            <span className="ml-2 text-xs text-gray-400">
                                (Tu cuenta)
                            </span>
                            )}
                        </td>

                        <td className="p-3 whitespace-nowrap">
                            {usuario.correo}
                        </td>

                        <td className="p-3 whitespace-nowrap capitalize text-base font-semibold text-oro-claro">
                            {usuario.rol}
                        </td>

                        <td className="p-3 whitespace-nowrap">
                            {renderEstado(usuario)}
                        </td>

                        <td className="p-3">
                            {renderAcciones(usuario, "flex min-w-max justify-center gap-2")}
                        </td>
                        </tr>
                    );
                    })
                )}
                </tbody>
            </table>
            </div>
        </div>

          {/* Paginación */}
        {paginacion && paginacion.totalPaginas > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-4 mt-6">
            <p>
                Página {paginacion.pagina} de {paginacion.totalPaginas}
                {" · "}
                {paginacion.total} usuarios
            </p>

            <div className="flex gap-2">
                <button
                type="button"
                onClick={() => setPagina((actual) => actual - 1)}
                disabled={pagina <= 1}
                className="btn btn-solido disabled:opacity-40 disabled:cursor-not-allowed"
                >
                Anterior
                </button>

                <button
                type="button"
                onClick={() => setPagina((actual) => actual + 1)}
                disabled={pagina >= paginacion.totalPaginas}
                className="btn btn-solido disabled:opacity-40 disabled:cursor-not-allowed"
                >
                Siguiente
                </button>
            </div>
            </div>
        )}
        </>
    )}

      {/* Modal de edición */}
    {usuarioSeleccionado && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
        <form
            onSubmit={guardarCambios}
            noValidate
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl bg-card text-tinta p-6 shadow-xl"
        >
            <h2 className="text-xl font-bold mb-6">
            Editar usuario
            </h2>

            <div className="flex flex-col gap-4">
            <div>
                <label htmlFor="nombre" className="block mb-1">
                Nombre
                </label>

                <input
                id="nombre"
                name="nombre"
                type="text"
                value={datosEdicion.nombre}
                onChange={manejarCambio}
                maxLength={100}
                className="w-full rounded-lg border border-gray-400 p-2"
                />

                {errores.nombre && (
                <p className="text-red-500 text-sm mt-1">
                    {errores.nombre}
                </p>
                )}
            </div>

            <div>
                <label htmlFor="correo" className="block mb-1">
                Correo
                </label>

                <input
                id="correo"
                name="correo"
                type="email"
                value={datosEdicion.correo}
                onChange={manejarCambio}
                className="w-full rounded-lg border border-gray-400 p-2"
                />

                {errores.correo && (
                <p className="text-red-500 text-sm mt-1">
                    {errores.correo}
                </p>
                )}
            </div>

            <div>
                <label htmlFor="rol" className="block mb-1">
                Rol
                </label>

                <select
                id="rol"
                name="rol"
                value={datosEdicion.rol}
                onChange={manejarCambio}
                className="w-full rounded-lg border border-gray-400 p-2"
                >
                <option value="usuario" disabled={esMiCuenta(usuarioSeleccionado)}>Usuario</option>
                <option value="administrador">Administrador</option>
                </select>

                {errores.rol && (
                <p className="text-red-500 text-sm mt-1">
                    {errores.rol}
                </p>
                )}
            </div>

            {errores.general && (
                <p className="rounded-lg bg-red-100 p-3 text-red-700 text-sm">
                {errores.general}
                </p>
            )}
            </div>

            <div className="flex justify-end gap-3 mt-6">
            <button
                type="button"
                onClick={cerrarModal}
                disabled={guardando}
                className="btn border border-oro/40 text-tinta hover:bg-oro/10 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Cancelar
            </button>

            <button
                type="submit"
                disabled={guardando}
                className="btn btn-solido disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {guardando ? "Guardando..." : "Guardar cambios"}
            </button>
            </div>
        </form>
        </div>
    )}
    
{usuarioACambiar && (
<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
    <div
    role="dialog"
    aria-modal="true"
    aria-labelledby="titulo-estado"
    className="w-full max-w-md rounded-xl bg-card text-tinta p-6 shadow-xl"
    >
    <h2 id="titulo-estado" className="text-xl font-bold mb-3">
        {usuarioACambiar.estado === "activo"
        ? "Suspender usuario"
        : "Reactivar usuario"}
    </h2>

    <p className="mb-2">
        ¿Estás seguro de que querés{" "}
        {usuarioACambiar.estado === "activo" ? "suspender" : "reactivar"} a{" "}
        <strong>{usuarioACambiar.nombre}</strong>?
    </p>

    <p className="mb-6 text-sm text-suave">
        {usuarioACambiar.estado === "activo"
        ? "No va a poder iniciar sesión hasta que lo reactives."
        : "Va a poder iniciar sesión nuevamente."}
    </p>

    <div className="flex justify-end gap-3">
        <button
        type="button"
        onClick={() => setUsuarioACambiar(null)}
        disabled={usuarioProcesando !== null}
        className="btn min-h-11 border border-oro/40 text-tinta hover:bg-oro/10 disabled:opacity-50 disabled:cursor-not-allowed"
        >
        Cancelar
        </button>

        <button
        type="button"
        onClick={confirmarCambioEstado}
        disabled={usuarioProcesando !== null}
        className="btn btn-solido min-h-11 disabled:opacity-50 disabled:cursor-not-allowed"
        >
        {usuarioProcesando !== null
            ? "Procesando..."
            : usuarioACambiar.estado === "activo"
            ? "Sí, suspender"
            : "Sí, reactivar"}
        </button>
    </div>
    </div>
</div>
)}

      {/* Modal de confirmación de eliminación */}
    {usuarioAEliminar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
        <div className="w-full max-w-md rounded-xl bg-card text-tinta p-6 shadow-xl">
            <h2 className="text-xl font-bold mb-3">
            Eliminar usuario
            </h2>

            <p className="mb-6">
            ¿Estás seguro de que querés eliminar a{" "}
            <strong>{usuarioAEliminar.nombre}</strong>?
            Esta acción no se puede deshacer.
            </p>

            <div className="flex justify-end gap-3">
            <button
                type="button"
                onClick={() => setUsuarioAEliminar(null)}
                disabled={eliminando}
                className="btn border border-oro/40 text-tinta hover:bg-oro/10 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Cancelar
            </button>

            <button
                type="button"
                onClick={confirmarEliminacion}
                disabled={eliminando}
                className="btn bg-red-700 text-white hover:bg-red-800 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {eliminando ? "Eliminando..." : "Sí, eliminar"}
            </button>
            </div>
        </div>
        </div>
    )}
    </main>
);
};

export default AdminUsuarios;
