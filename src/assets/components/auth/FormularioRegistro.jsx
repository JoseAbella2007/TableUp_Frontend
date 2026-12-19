import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registrarUsuario } from "../../service/autenticacion";
import { RUTAS } from "../../routes/rutas";
import { Eye, EyeOff } from "lucide-react";

const FormularioRegistro = () => {
const navigate = useNavigate();
const [datos, setDatos] = useState({
    nombre: "",
    correo: "",
    contraseña: "",
    confirmarContraseña: "",
});

const [errores, setErrores] = useState({});
const [mensaje, setMensaje] = useState("");
const [cargando, setCargando] = useState(false);
const [mostrarContraseña, setMostrarContraseña] = useState({
    contraseña: false,
    confirmarContraseña: false,
});

const manejarCambio = (e) => {
    const { name, value } = e.target;
    const campo = campos.find((campo) => campo.name === name);

    if (campo && value.length > campo.maxLength) return;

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

    if (!datos.nombre.trim()) {
        nuevosErrores.nombre = "El nombre es obligatorio";
    } else if (datos.nombre.trim().length < 3 || datos.nombre.trim().length > 100) {
        nuevosErrores.nombre = "El nombre debe tener entre 3 y 100 caracteres";
    }

    if (!datos.correo.trim()) {
        nuevosErrores.correo = "El correo es obligatorio";
    } else if (
        datos.correo.trim().length < 10 ||
        datos.correo.trim().length > 50
) {
        nuevosErrores.correo = "El correo debe tener entre 10 y 50 caracteres";
    } else if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo.trim())
) {
        nuevosErrores.correo = "El correo electrónico no tiene un formato válido";
}

    const regexContraseña =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\da-zA-Z]).{8,18}$/;

    if (!datos.contraseña) {
        nuevosErrores.contraseña = "La contraseña es obligatoria";
    } else if (datos.contraseña.length < 8 || datos.contraseña.length > 18) {
        nuevosErrores.contraseña = "La contraseña debe tener entre 8 y 18 caracteres";
    } else if (!regexContraseña.test(datos.contraseña)) {
        nuevosErrores.contraseña =
            "Debe incluir mayúscula, minúscula, número y carácter especial";
    }

    if (!datos.confirmarContraseña) {
        nuevosErrores.confirmarContraseña = "Debés confirmar tu contraseña";
    } else if (datos.confirmarContraseña.length < 8 || datos.confirmarContraseña.length > 18) {
        nuevosErrores.confirmarContraseña =
            "La confirmación debe tener entre 8 y 18 caracteres";
    } else if (datos.contraseña !== datos.confirmarContraseña) {
        nuevosErrores.confirmarContraseña = "Las contraseñas no coinciden";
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
// confirmarContraseña solo se usa para validar en el front: no se envía al back.
const datosRegistro = { ...datos };
delete datosRegistro.confirmarContraseña;

datosRegistro.correo = datosRegistro.correo.trim().toLowerCase();

const respuesta = await registrarUsuario(datosRegistro);

setMensaje(respuesta.mensaje || "Usuario registrado correctamente.");

// Registro exitoso: en un momento lleva al login para iniciar sesión.
setTimeout(() => navigate(RUTAS.LOGIN, { state: { registrado: true } }), 1500);
} catch (error) {
    console.error("Error al registrar:", error);
    console.error("Respuesta del backend:", error.response?.data);

    const respuesta = error.response?.data;

    setMensaje(
        respuesta?.mensaje || "No se pudo registrar el usuario."
    );

    if (respuesta?.errores) {
        const erroresBackend = {};

        respuesta.errores.forEach((error) => {
            erroresBackend[error.campo] = error.mensaje;
        });

        setErrores((prev) => ({
            ...prev,
            ...erroresBackend,
        }));
    }
} finally {
    setCargando(false);
}
};
const campos = [
    {
        name: "nombre",
        label: "Nombre completo",
        placeholder: "Tu nombre",
        type: "text",
        autocomplete: "name",
        minLength: 3,
        maxLength: 100,
    },
    {
        name: "correo",
        label: "Correo electrónico",
        placeholder: "ejemplo@correo.com",
        type: "email",
        autocomplete: "email",
        minLength: 10,
        maxLength: 50,
    },
    {
        name: "contraseña",
        label: "Contraseña",
        placeholder: "Creá una contraseña",
        type: "password",
        autocomplete: "new-password",
        minLength: 8,
        maxLength: 18,
    },
    {
        name: "confirmarContraseña",
        label: "Confirmar contraseña",
        placeholder: "Repetí tu contraseña",
        type: "password",
        autocomplete: "new-password",
        minLength: 8,
        maxLength: 18,
    },
];

return (
    <section className="min-h-screen bg-fondo flex items-center justify-center px-5 py-16 font-body">

    <div className="w-full max-w-5xl overflow-hidden rounded-2xl bg-marfil shadow-2xl grid md:grid-cols-2">

        <div className="tema-oscuro flex flex-col justify-between p-9 md:p-12 min-h-[300px]">

        <div>
            <span className="text-oro-claro text-xs uppercase tracking-[0.3em]">
            TableUp
            </span>

            <h1 className="font-display text-5xl md:text-6xl text-marfil mt-8 leading-tight">
            Una mesa
            <br />
            te espera.
            </h1>

            <p className="text-niebla mt-6 leading-relaxed max-w-sm">
            Creá tu cuenta y disfrutá de una experiencia gastronómica
            pensada para cada ocasión.
            </p>
        </div>

        <div className="mt-12 border-t border-oro/30 pt-5">
            <p className="font-display italic text-oro-claro text-2xl">
            Tu próxima experiencia comienza acá.
            </p>
        </div>

        </div>

        <div className="p-7 md:p-12">

        <div className="mb-8">
            <span className="text-oro-oscuro uppercase tracking-[0.2em] text-xs">
            Bienvenido a TableUp
            </span>

            <h2 className="font-display text-4xl text-tinta mt-2">
            Crear cuenta
            </h2>

            <p className="text-suave text-sm mt-2">
            Completá tus datos para registrarte.
            </p>
        </div>

        <form noValidate onSubmit={manejarEnvio} className="space-y-5">

            {campos.map((campo) => (
            <div key={campo.name}>
                <label
                htmlFor={campo.name}
                className="block text-sm font-medium text-tinta mb-2"
                >
                {campo.label}
                </label>
            <div className="relative">
                <input
                id={campo.name}
                name={campo.name}
                type={
                campo.type === "password" && mostrarContraseña[campo.name]
                ? "text"
                : campo.type}
                autoComplete={campo.autocomplete}
                placeholder={campo.placeholder}
                value={datos[campo.name]}
                onChange={manejarCambio}
                minLength={campo.minLength}
                maxLength={campo.maxLength}
                className={`w-full rounded-lg border bg-white px-4 py-3 pr-12 text-sm text-tinta outline-none transition placeholder:text-niebla focus:border-oro focus:ring-2 focus:ring-oro/20 ${
            errores[campo.name]
                ? "border-red-500"
                : "border-oro/30"
        }`}
    />
    {campo.type === "password" && (
        <button
            type="button"
            onClick={() =>
                setMostrarContraseña((prev) => ({
                    ...prev,
                    [campo.name]: !prev[campo.name],
                }))
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 text-suave hover:text-tinta"
            aria-label={
                mostrarContraseña[campo.name]
                    ? "Ocultar contraseña"
                    : "Mostrar contraseña"
            }
        >
                    {mostrarContraseña[campo.name] ? (
            <EyeOff size={19} strokeWidth={1.6} />
        ) : (
            <Eye size={19} strokeWidth={1.6} />
        )}
        </button>
    )}
</div>
                {errores[campo.name] && (
                <p className="text-red-600 text-xs mt-1.5">
                    {errores[campo.name]}
                </p>
                )}
            </div>
            ))}

            {mensaje && (
            <p className="text-sm text-salvia">
                {mensaje}
            </p>
            )}

<button
type="submit"
disabled={cargando}
className="w-full rounded-lg bg-oro-claro py-3.5 text-sobre-oro font-medium tracking-wide transition hover:bg-oro-brillo disabled:opacity-50 disabled:cursor-not-allowed"
>
{cargando ? "Registrando..." : "Registrarse"}
</button>
        </form>

        <p className="text-center text-sm text-suave mt-8">
            ¿Ya tenés una cuenta?{" "}
            <a
            href="/login"
            className="text-oro-oscuro font-medium hover:underline"
            >
            Iniciá sesión
            </a>
        </p>

        </div>
    </div>
    </section>
);
};
export default FormularioRegistro;