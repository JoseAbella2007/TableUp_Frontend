import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { restablecerContrasena } from "../service/autenticacion";

const RestablecerContrasena = () => {
    const { token } = useParams();

    const [datos, setDatos] = useState({
        contraseña: "",
        confirmarContraseña: "",
    });

    const [errores, setErrores] = useState({});
    const [mensaje, setMensaje] = useState("");
    const [exito, setExito] = useState(false);
    const [cargando, setCargando] = useState(false);

    const [mostrarContraseña, setMostrarContraseña] = useState(false);
    const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false);

    const manejarCambio = (e) => {
        const { name, value } = e.target;

        setDatos((prev) => ({
            ...prev,
            [name]: value,
        }));

        setErrores((prev) => ({
            ...prev,
            [name]: "",
        }));

        setMensaje("");
    };

    const validarFormulario = () => {
        const nuevosErrores = {};

        if (!datos.contraseña) {
            nuevosErrores.contraseña = "La contraseña es obligatoria";
        } else if (
            !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\da-zA-Z]).{8,18}$/.test(datos.contraseña)
        ) {
            nuevosErrores.contraseña =
                "Debe tener entre 8 y 18 caracteres, mayúscula, minúscula, número y carácter especial";
        }

        if (!datos.confirmarContraseña) {
            nuevosErrores.confirmarContraseña =
                "Debés confirmar la contraseña";
        } else if (datos.contraseña !== datos.confirmarContraseña) {
            nuevosErrores.confirmarContraseña =
                "Las contraseñas no coinciden";
        }

        setErrores(nuevosErrores);

        return Object.keys(nuevosErrores).length === 0;
    };

    const manejarEnvio = async (e) => {
        e.preventDefault();

        if (!validarFormulario()) return;

        setCargando(true);
        setMensaje("");

        try {
            const respuesta = await restablecerContrasena(
                token,
                datos.contraseña
            );

            setExito(true);
            setMensaje(respuesta.mensaje);

        } catch (error) {
            const erroresBackend = error.response?.data?.errores;

            if (erroresBackend?.length) {
                const nuevosErrores = {};

                erroresBackend.forEach((error) => {
                    nuevosErrores[error.campo] = error.mensaje;
                });

                setErrores(nuevosErrores);
            } else {
                setMensaje(
                    error.response?.data?.mensaje ||
                    "No se pudo restablecer la contraseña."
                );
            }
        } finally {
            setCargando(false);
        }
    };

    // Clases compartidas de los inputs (text-base en móvil evita el zoom automático de iOS)
    const claseInput = (hayError) =>
        `w-full rounded-lg border bg-white px-4 py-3 pr-12 text-base sm:text-sm text-tinta outline-none transition placeholder:text-niebla focus:border-oro focus:ring-2 focus:ring-oro/20 ${
            hayError ? "border-red-500" : "border-oro/30"
        }`;

    // Botón del ojo con área táctil más grande
    const claseBotonOjo =
        "absolute right-1 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-lg text-oro-oscuro hover:text-oro";

    return (
        <section className="min-h-screen bg-fondo flex items-center justify-center px-4 py-6 sm:px-6 sm:py-12 lg:py-16 font-body">

            <div className="w-full max-w-md sm:max-w-xl lg:max-w-5xl overflow-hidden rounded-2xl bg-marfil shadow-2xl grid lg:grid-cols-2">

                {/* Panel decorativo: compacto en móvil, completo en escritorio */}
                <div className="tema-oscuro flex flex-col justify-between p-6 sm:p-10 lg:p-12 lg:min-h-[560px]">

                    <div>
                        <span className="text-oro-claro text-xs uppercase tracking-[0.3em]">
                            TableUp
                        </span>

                        <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl text-marfil mt-4 sm:mt-6 lg:mt-8 leading-tight">
                            Una nueva
                            <br />
                            oportunidad.
                        </h1>

                        <p className="text-niebla text-sm sm:text-base mt-4 sm:mt-6 leading-relaxed max-w-sm">
                            Creá una nueva contraseña para volver a disfrutar
                            de tu experiencia en TableUp.
                        </p>
                    </div>

                    {/* La frase se oculta en pantallas chicas para ir directo al formulario */}
                    <div className="hidden sm:block mt-10 lg:mt-12 border-t border-oro/30 pt-5">
                        <p className="font-display italic text-oro-claro text-xl lg:text-2xl">
                            Cada encuentro merece una buena mesa.
                        </p>
                    </div>

                </div>

                <div className="p-6 sm:p-10 lg:p-12">

                    <div className="mb-6 sm:mb-8">
                        <span className="text-oro-oscuro uppercase tracking-[0.2em] text-xs">
                            Recuperación de cuenta
                        </span>

                        <h2 className="font-display text-3xl sm:text-4xl text-tinta mt-2">
                            Nueva contraseña
                        </h2>

                        <p className="text-suave text-sm mt-2">
                            Ingresá y confirmá tu nueva contraseña.
                        </p>
                    </div>

                    {!exito ? (
                        <form onSubmit={manejarEnvio} className="space-y-4 sm:space-y-5">

                            <div>
                                <label
                                    htmlFor="contraseña"
                                    className="block text-sm font-medium text-tinta mb-2"
                                >
                                    Nueva contraseña
                                </label>

                                <div className="relative">
                                    <input
                                        id="contraseña"
                                        name="contraseña"
                                        type={mostrarContraseña ? "text" : "password"}
                                        autoComplete="new-password"
                                        placeholder="Ingresá tu nueva contraseña"
                                        minLength={8}
                                        maxLength={18}
                                        value={datos.contraseña}
                                        onChange={manejarCambio}
                                        className={claseInput(errores.contraseña)}
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setMostrarContraseña((prev) => !prev)}
                                        className={claseBotonOjo}
                                        aria-label={mostrarContraseña ? "Ocultar contraseña" : "Mostrar contraseña"}
                                    >
                                        {mostrarContraseña ? <EyeOff size={19} /> : <Eye size={19} />}
                                    </button>
                                </div>

                                {errores.contraseña && (
                                    <p className="text-red-600 text-xs mt-1.5 break-words">
                                        {errores.contraseña}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="confirmarContraseña"
                                    className="block text-sm font-medium text-tinta mb-2"
                                >
                                    Confirmar contraseña
                                </label>

                                <div className="relative">
                                    <input
                                        id="confirmarContraseña"
                                        name="confirmarContraseña"
                                        type={mostrarConfirmacion ? "text" : "password"}
                                        autoComplete="new-password"
                                        placeholder="Repetí tu nueva contraseña"
                                        minLength={8}
                                        maxLength={18}
                                        value={datos.confirmarContraseña}
                                        onChange={manejarCambio}
                                        className={claseInput(errores.confirmarContraseña)}
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setMostrarConfirmacion((prev) => !prev)}
                                        className={claseBotonOjo}
                                        aria-label={mostrarConfirmacion ? "Ocultar contraseña" : "Mostrar contraseña"}
                                    >
                                        {mostrarConfirmacion ? <EyeOff size={19} /> : <Eye size={19} />}
                                    </button>
                                </div>

                                {errores.confirmarContraseña && (
                                    <p className="text-red-600 text-xs mt-1.5 break-words">
                                        {errores.confirmarContraseña}
                                    </p>
                                )}
                            </div>

                            {mensaje && (
                                <p className="text-red-600 text-sm break-words">
                                    {mensaje}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={cargando}
                                className="w-full rounded-lg bg-oro-claro py-3.5 text-base sm:text-sm text-sobre-oro font-medium tracking-wide transition hover:bg-oro-brillo disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {cargando ? "Guardando..." : "Cambiar contraseña"}
                            </button>

                        </form>
                    ) : (
                        <div className="space-y-6">
                            <p className="text-green-700 text-sm break-words">
                                {mensaje}
                            </p>

                            <Link
                                to="/login"
                                className="block w-full rounded-lg bg-oro-claro py-3.5 text-center text-base sm:text-sm text-sobre-oro font-medium tracking-wide transition hover:bg-oro-brillo"
                            >
                                Ir a iniciar sesión
                            </Link>
                        </div>
                    )}

                    {!exito && (
                        <p className="text-center text-sm text-suave mt-6 sm:mt-8">
                            ¿Recordaste tu contraseña?{" "}
                            <Link
                                to="/login"
                                className="text-oro-oscuro font-medium hover:underline"
                            >
                                Iniciar sesión
                            </Link>
                        </p>
                    )}

                </div>
            </div>
        </section>
    );
};

export default RestablecerContrasena;
