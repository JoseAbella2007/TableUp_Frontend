import { Link } from "react-router-dom";
import { RUTAS } from "../../routes/rutas";

// Se muestra cuando un usuario sin rol de administrador entra a una ruta de admin.
const SinPermisos = () => {
  return (
    <section className="tema-oscuro px-4 py-26">
      <div className="mx-auto max-w-xl text-center">
        <i className="fa-solid fa-lock text-3xl text-oro" aria-hidden="true"></i>
        <h1 className="mt-5 text-5xl">No tenés permisos</h1>
        <p className="mt-4 text-suave">
          Esta sección es solo para administradores del restaurante.
        </p>
        <Link to={RUTAS.INICIO} className="btn mt-8">
          Volver al inicio
        </Link>
      </div>
    </section>
  );
};

export default SinPermisos;
