import { useEffect, useState } from "react";
import {
  obtenerUsuarios,
  actualizarUsuario,
  cambiarEstadoUsuario,
  eliminarUsuario,
} from "../service/usuarios";

const AdminUsuarios = () => {
  // Usuarios y paginación
  const [usuarios, setUsuarios] = useState([]);
  const [paginacion, setPaginacion] = useState(null);
  const [pagina, setPagina] = useState(1);

  // Carga y mensajes
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [mensajeExito, setMensajeExito] = useState("");

  // Edición de usuarios
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);
  const [datosEdicion, setDatosEdicion] = useState({
    nombre: "",
    correo: "",
    rol: "usuario",
  });

  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);

  // Suspensión y reactivación
  const [usuarioProcesando, setUsuarioProcesando] = useState(null);

  // Eliminación
  const [usuarioAEliminar, setUsuarioAEliminar] = useState(null);
  const [eliminando, setEliminando] = useState(false);

  // Cargar usuarios
  useEffect(() => {
    const cargarUsuarios = async () => {
      try {
        setCargando(true);
        setError("");

        const respuesta = await obtenerUsuarios(pagina);

        setUsuarios(respuesta.usuarios || []);
        setPaginacion(respuesta.paginacion);
      } catch (error) {
        setError(
          error.response?.data?.mensaje ||
            "No se pudieron cargar los usuarios."
        );
      } finally {
        setCargando(false);
      }
    };

    cargarUsuarios();
  }, [pagina]);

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
    setError("");
  };

  // Cerrar modal de edición
  const cerrarModal = () => {
    if (guardando) return;

    setUsuarioSeleccionado(null);
    setErrores({});
  };

  // Manejar cambios del formulario
  const manejarCambio = (e) => {
    const { name, value } = e.target;

    setDatosEdicion((datosAnteriores) => ({
      ...datosAnteriores,
      [name]: value,
    }));

    setErrores((erroresAnteriores) => ({
      ...erroresAnteriores,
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

      await actualizarUsuario(usuarioSeleccionado._id, {
        nombre: datosEdicion.nombre.trim(),
        correo: datosEdicion.correo.trim(),
        rol: datosEdicion.rol,
      });

      const respuesta = await obtenerUsuarios(pagina);

      setUsuarios(respuesta.usuarios || []);
      setPaginacion(respuesta.paginacion);

      setUsuarioSeleccionado(null);
      setMensajeExito("¡Usuario actualizado correctamente!");
    } catch (error) {
      const erroresBackend = error.response?.data?.errores;

      if (erroresBackend?.length) {
        const nuevosErrores = {};

        erroresBackend.forEach((error) => {
          if (error.campo) {
            nuevosErrores[error.campo] = error.mensaje;
          }
        });

        setErrores({
          ...nuevosErrores,
          general: Object.keys(nuevosErrores).length
            ? ""
            : "No se pudieron guardar los cambios.",
        });
      } else {
        setErrores({
          general:
            error.response?.data?.mensaje ||
            "No se pudieron guardar los cambios.",
        });
      }
    } finally {
      setGuardando(false);
    }
  };

  // Suspender o reactivar usuario
  const manejarCambioEstado = async (usuario) => {
    if (usuarioProcesando) return;

    const nuevoEstado =
      usuario.estado === "activo" ? "suspendido" : "activo";

    const accion =
      nuevoEstado === "suspendido" ? "suspender" : "reactivar";

    const confirmado = window.confirm(
      `¿Estás seguro de que querés ${accion} a ${usuario.nombre}?`
    );

    if (!confirmado) return;

    try {
      setUsuarioProcesando(usuario._id);
      setError("");
      setMensajeExito("");

      await cambiarEstadoUsuario(usuario._id, nuevoEstado);

      setUsuarios((usuariosAnteriores) =>
        usuariosAnteriores.map((u) =>
          u._id === usuario._id
            ? { ...u, estado: nuevoEstado }
            : u
        )
      );

      setMensajeExito(
        nuevoEstado === "suspendido"
          ? "Usuario suspendido correctamente."
          : "Usuario reactivado correctamente."
      );
    } catch (error) {
      setError(
        error.response?.data?.mensaje ||
          "No se pudo cambiar el estado del usuario."
      );
    } finally {
      setUsuarioProcesando(null);
    }
  };

  // Abrir confirmación de eliminación
  const abrirConfirmacionEliminacion = (usuario) => {
    setUsuarioAEliminar(usuario);
    setMensajeExito("");
    setError("");
  };

  // Cancelar eliminación
  const cancelarEliminacion = () => {
    if (eliminando) return;

    setUsuarioAEliminar(null);
  };

  // Eliminar usuario
  const confirmarEliminacion = async () => {
    if (!usuarioAEliminar || eliminando) return;

    try {
      setEliminando(true);
      setError("");
      setMensajeExito("");

      await eliminarUsuario(usuarioAEliminar._id);

      setUsuarios((usuariosAnteriores) =>
        usuariosAnteriores.filter(
          (usuario) => usuario._id !== usuarioAEliminar._id
        )
      );

      setMensajeExito(
        `El usuario ${usuarioAEliminar.nombre} fue eliminado correctamente.`
      );

      setUsuarioAEliminar(null);
    } catch (error) {
      setError(
        error.response?.data?.mensaje ||
          "No se pudo eliminar el usuario."
      );
    } finally {
      setEliminando(false);
    }
  };

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-6">
        Gestión de usuarios
      </h1>

      {/* Mensaje de éxito */}
      {mensajeExito && (
        <p className="mb-4 rounded-lg bg-green-100 p-3 text-green-800">
          {mensajeExito}
        </p>
      )}

      {/* Mensaje de error */}
      {error && (
        <p className="mb-4 rounded-lg bg-red-100 p-3 text-red-800">
          {error}
        </p>
      )}

      {/* Tabla de usuarios */}
      {cargando ? (
        <p className="text-center p-6">
          Cargando usuarios...
        </p>
      ) : (
        <>
          <div className="overflow-x-auto rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="p-3">Nombre</th>
                  <th className="p-3">Correo</th>
                  <th className="p-3">Rol</th>
                  <th className="p-3">Estado</th>
                  <th className="p-3">Acciones</th>
                </tr>
              </thead>

              <tbody>
                {usuarios.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="p-6 text-center">
                      No hay usuarios registrados.
                    </td>
                  </tr>
                ) : (
                  usuarios.map((usuario) => (
                    <tr key={usuario._id} className="border-b">
                      <td className="p-3">{usuario.nombre}</td>
                      <td className="p-3">{usuario.correo}</td>
                      <td className="p-3">{usuario.rol}</td>

                      <td className="p-3">
                        <span
                          className={`rounded-full px-3 py-1 text-sm ${
                            usuario.estado === "activo"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {usuario.estado}
                        </span>
                      </td>

                      <td className="p-3">
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => abrirModal(usuario)}
                            className="px-3 py-2 rounded-lg bg-vino text-white hover:opacity-80"
                          >
                            Editar
                          </button>

                          <button
                            type="button"
                            onClick={() => manejarCambioEstado(usuario)}
                            disabled={usuarioProcesando !== null}
                            className={`px-3 py-2 rounded-lg text-white hover:opacity-80 disabled:opacity-50 ${
                              usuario.estado === "activo"
                                ? "bg-red-700"
                                : "bg-green-700"
                            }`}
                          >
                            {usuarioProcesando === usuario._id
                              ? "Procesando..."
                              : usuario.estado === "activo"
                                ? "Suspender"
                                : "Reactivar"}
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              abrirConfirmacionEliminacion(usuario)
                            }
                            disabled={
                              usuarioProcesando !== null || eliminando
                            }
                            className="px-3 py-2 rounded-lg bg-gray-700 text-white hover:opacity-80 disabled:opacity-50"
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Paginación */}
          {paginacion && paginacion.totalPaginas > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-4 mt-6">
              <p>
                Página {paginacion.pagina} de{" "}
                {paginacion.totalPaginas}
                {" · "}
                {paginacion.total} usuarios
              </p>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setPagina((actual) => actual - 1)}
                  disabled={pagina <= 1}
                  className="px-4 py-2 rounded-lg bg-vino text-white disabled:opacity-40"
                >
                  Anterior
                </button>

                <button
                  type="button"
                  onClick={() => setPagina((actual) => actual + 1)}
                  disabled={pagina >= paginacion.totalPaginas}
                  className="px-4 py-2 rounded-lg bg-vino text-white disabled:opacity-40"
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
            className="w-full max-w-lg rounded-xl bg-card p-6 shadow-xl"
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
                  <option value="usuario">Usuario</option>
                  <option value="administrador">
                    Administrador
                  </option>
                </select>

                {errores.rol && (
                  <p className="text-red-500 text-sm mt-1">
                    {errores.rol}
                  </p>
                )}
              </div>

              {errores.general && (
                <p className="text-red-500 text-sm">
                  {errores.general}
                </p>
              )}
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={cerrarModal}
                disabled={guardando}
                className="px-4 py-2 rounded-lg border disabled:opacity-50"
              >
                Cancelar
              </button>

              <button
                type="submit"
                disabled={guardando}
                className="px-4 py-2 rounded-lg bg-vino text-white disabled:opacity-50"
              >
                {guardando ? "Guardando..." : "Guardar cambios"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal de confirmación de eliminación */}
      {usuarioAEliminar && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl bg-card p-6 shadow-xl">
            <h2 className="text-xl font-bold mb-4">
              Confirmar eliminación
            </h2>

            <p className="mb-6">
              ¿Estás seguro de que querés eliminar al usuario{" "}
              <strong>{usuarioAEliminar.nombre}</strong>?

              Esta acción no se puede deshacer.
            </p>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={cancelarEliminacion}
                disabled={eliminando}
                className="px-4 py-2 rounded-lg border disabled:opacity-50"
              >
                Cancelar
              </button>

              <button
                type="button"
                onClick={confirmarEliminacion}
                disabled={eliminando}
                className="px-4 py-2 rounded-lg bg-red-700 text-white disabled:opacity-50"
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


