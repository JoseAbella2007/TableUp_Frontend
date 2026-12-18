
import { useState } from "react";
import { Link } from "react-router-dom";
import { solicitarRecuperacion } from "../service/autenticacion";

const RecuperarContrasena = () => {
    const [correo, setCorreo] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);
    const [enviado, setEnviado] = useState(false);

    const manejarEnvio = async (e) => {
        e.preventDefault();

        if (!correo.trim()) {
            setError("El correo electrónico es obligatorio");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
            setError("Ingresá un correo electrónico válido");
            return;
        }

        setCargando(true);
        setError("");
        setMensaje("");

        try {
            const respuesta = await solicitarRecuperacion(correo.trim());

            setMensaje(
                respuesta.mensaje ||
                "Si el correo está registrado, recibirás un enlace de recuperación."
            );

            setEnviado(true);
        } catch (error) {
            setError(
                error.response?.data?.mensaje ||
                "No se pudo procesar la solicitud. Intentá nuevamente."
            );
        } finally {
            setCargando(false);
        }
    };

    return (
        <section className="min-h-screen bg-fondo flex items-center justify-center px-5 py-16 font-body">

            <div className="w-full max-w-xl rounded-2xl bg-marfil shadow-2xl p-8 md:p-12">

                <span className="text-oro-oscuro text-xs uppercase tracking-[0.3em]">
                    TableUp
                </span>

                <h1 className="font-display text-4xl text-tinta mt-8">
                    Recuperar contraseña
                </h1>

                <p className="text-suave text-sm mt-3 leading-relaxed">
                    Ingresá el correo electrónico asociado a tu cuenta.
                    Te enviaremos un enlace para que puedas crear una nueva contraseña.
                </p>

                {!enviado ? (
                    <form onSubmit={manejarEnvio} className="mt-8 space-y-5">

                        <div>
                            <label
                                htmlFor="correo"
                                className="block text-sm font-medium text-tinta mb-2"
                            >
                                Correo electrónico
                            </label>

                            <input
                                id="correo"
                                type="email"
                                value={correo}
                                onChange={(e) => {
                                    setCorreo(e.target.value);
                                    setError("");
                                }}
                                placeholder="ejemplo@correo.com"
                                maxLength={50}
                                className={`w-full rounded-lg border bg-white px-4 py-3 text-sm text-tinta outline-none transition focus:border-oro focus:ring-2 focus:ring-oro/20 ${
                                    error ? "border-red-500" : "border-oro/30"
                                }`}
                            />

                            {error && (
                                <p className="text-red-600 text-xs mt-1.5">
                                    {error}
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={cargando}
                            className="w-full rounded-lg bg-oro-claro py-3.5 text-sobre-oro font-medium tracking-wide transition hover:bg-oro-brillo disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {cargando ? "Enviando..." : "Enviar enlace de recuperación"}
                        </button>

                    </form>
                ) : (
                    <div className="mt-8">
                        <p className="text-sm text-tinta leading-relaxed">
                            {mensaje}
                        </p>
                    </div>
                )}

                <div className="text-center mt-8">
                    <Link
                        to="/login"
                        className="text-sm text-oro-oscuro font-medium hover:underline"
                    >
                        Volver al inicio de sesión
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default RecuperarContrasena;
