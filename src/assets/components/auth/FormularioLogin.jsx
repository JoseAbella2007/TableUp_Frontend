import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { iniciarSesion } from "../../service/autenticacion";
import { Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";

const FormularioLogin = () => {
const { iniciarSesion: guardarAutenticacion } = useAuth();

const [datos, setDatos] = useState({
    correo: "",
    contraseña: "",
});

const [errores, setErrores] = useState({});
const [mensaje, setMensaje] = useState("");
const [cargando, setCargando] = useState(false);
const [mostrarContraseña, setMostrarContraseña] = useState(false);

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
    if (!datos.correo.trim()) {
        nuevosErrores.correo = "El correo es obligatorio";
    } else if (datos.correo.length < 5 || datos.correo.length > 50) {
        nuevosErrores.correo = "El correo debe tener entre 5 y 50 caracteres";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo)) {
        nuevosErrores.correo = "El correo no tiene un formato válido";
    }
    if (!datos.contraseña) {
        nuevosErrores.contraseña = "La contraseña es obligatoria";
    } else if (datos.contraseña.length < 8 || datos.contraseña.length > 18) {
        nuevosErrores.contraseña = "La contraseña debe tener entre 8 y 18 caracteres";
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
    const respuesta = await iniciarSesion(datos);
    guardarAutenticacion(
        respuesta.token,
        respuesta.usuario
    );
} catch (error) {
    setMensaje(
        error.response?.data?.mensaje ||
        "No se pudo iniciar sesión. Verificá tus datos."
    );
    } finally {
    setCargando(false);
    }
};

return (
    <section className="min-h-screen bg-fondo flex items-center justify-center px-5 py-16 font-body">

    <div className="w-full max-w-5xl overflow-hidden rounded-2xl bg-marfil shadow-2xl grid md:grid-cols-2">

        <div className="tema-oscuro flex flex-col justify-between p-9 md:p-12 min-h-[300px]">

        <div>
            <span className="text-oro-claro text-xs uppercase tracking-[0.3em]">
            TableUp
            </span>

            <h1 className="font-display text-5xl md:text-6xl text-marfil mt-8 leading-tight">
            Nos alegra
            <br />
            verte de nuevo.
            </h1>

            <p className="text-niebla mt-6 leading-relaxed max-w-sm">
            Ingresá a tu cuenta y preparate para disfrutar
            de tu próxima experiencia gastronómica.
            </p>
        </div>

        <div className="mt-12 border-t border-oro/30 pt-5">
            <p className="font-display italic text-oro-claro text-2xl">
            Cada encuentro merece una buena mesa.
            </p>
        </div>

        </div>

        <div className="p-7 md:p-12">

        <div className="mb-8">
            <span className="text-oro-oscuro uppercase tracking-[0.2em] text-xs">
            Bienvenido nuevamente
            </span>

            <h2 className="font-display text-4xl text-tinta mt-2">
            Iniciar sesión
            </h2>

            <p className="text-suave text-sm mt-2">
            Ingresá tus datos para continuar.
            </p>
        </div>

        <form onSubmit={manejarEnvio} className="space-y-5">

            <div>
            <label
                htmlFor="correo"
                className="block text-sm font-medium text-tinta mb-2"
            >
                Correo electrónico
            </label>

            <input
                id="correo"
                name="correo"
                type="email"
                autoComplete="email"
                placeholder="ejemplo@correo.com"
                minLength={5}
                maxLength={50}
                value={datos.correo}
                onChange={manejarCambio}
                className={`w-full rounded-lg border bg-white px-4 py-3 text-sm text-tinta outline-none transition placeholder:text-niebla focus:border-oro focus:ring-2 focus:ring-oro/20 ${
                errores.correo ? "border-red-500" : "border-oro/30"
                }`}
            />

            {errores.correo && (
                <p className="text-red-600 text-xs mt-1.5">
                {errores.correo}
                </p>
            )}
            </div>

            <div>
            <label
                htmlFor="contraseña"
                className="block text-sm font-medium text-tinta mb-2"
            >
                Contraseña
            </label>

<div className="relative">
    <input
        id="contraseña"
        name="contraseña"
        type={mostrarContraseña ? "text" : "password"}
        autoComplete="current-password"
        placeholder="Ingresá tu contraseña"
        value={datos.contraseña}
        onChange={manejarCambio}
        minLength={8}
        maxLength={18}
        className={`w-full rounded-lg border bg-white px-4 py-3 pr-12 text-sm text-tinta outline-none transition placeholder:text-niebla focus:border-oro focus:ring-2 focus:ring-oro/20 ${
            errores.contraseña ? "border-red-500" : "border-oro/30"
        }`}
    />
    <button
        type="button"
        onClick={() => setMostrarContraseña((prev) => !prev)}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-oro-oscuro hover:text-oro transition-colors"
        aria-label={mostrarContraseña ? "Ocultar contraseña" : "Mostrar contraseña"}
    >
        {mostrarContraseña ? (
            <EyeOff size={19} strokeWidth={1.6} />
        ) : (
            <Eye size={19} strokeWidth={1.6} />
        )}
    </button>
        </div>
            {errores.contraseña && (
                <p className="text-red-600 text-xs mt-1.5">
                {errores.contraseña}
                </p>
            )}
            </div>
            <div className="flex justify-start">
        <Link
        to="/recuperar-contrasena"
        className="text-sm text-oro-oscuro font-medium hover:underline"
        >
        ¿Olvidaste tu contraseña?
        </Link>
</div>

            {mensaje && (
            <p className="text-sm text-suave">
                {mensaje}
            </p>
            )}

            <button
            type="submit"
            disabled={cargando}
            className="w-full rounded-lg bg-oro-claro py-3.5 text-sobre-oro font-medium tracking-wide transition hover:bg-oro-brillo disabled:opacity-50 disabled:cursor-not-allowed"
            >
            {cargando ? "Ingresando..." : "Iniciar sesión"}
            </button>

        </form>

        <p className="text-center text-sm text-suave mt-8">
            ¿Todavía no tenés una cuenta?{" "}
            <a
            href="/registro"
            className="text-oro-oscuro font-medium hover:underline"
            >
            Registrate
            </a>
        </p>

        </div>
    </div>
    </section>
);
};

export default FormularioLogin;