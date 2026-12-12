import { Link } from "react-router-dom";
import Encabezado from "../components/common/encabezado";
import { RUTAS } from "../routes/rutas";
import { useAuth } from "../context/AuthContext";

const SECCIONES = [
  { to: RUTAS.ADMIN_USUARIOS, icono: "fa-users", titulo: "Usuarios", texto: "Ver, editar y suspender cuentas." },
  { to: RUTAS.ADMIN_RESERVAS, icono: "fa-calendar-check", titulo: "Reservas", texto: "Ver, editar y cancelar reservas." },
  { to: RUTAS.ADMIN_MESAS, icono: "fa-chair", titulo: "Mesas", texto: "Definir las mesas y su capacidad." },
  { to: RUTAS.ADMIN_RESENAS, icono: "fa-star", titulo: "Reseñas", texto: "Ocultar o eliminar opiniones." },
];

// Página de entrada del panel de administración, con acceso a cada gestión.
const AdminInicio = () => {
  const { usuario } = useAuth();

  return (
    <section className="tema-oscuro min-h-[70vh] px-4 py-16 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <Encabezado
          etiqueta="Panel de administración"
          titulo={`Hola, ${usuario?.nombre ?? "admin"}.`}
          destacado="¿Qué querés gestionar?"
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SECCIONES.map((s) => (
            <li key={s.to}>
              <Link
                to={s.to}
                className="group flex h-full flex-col border border-oro/30 bg-onix-claro p-7 transition-[translate,border-color] duration-500 hover:-translate-y-1.5 hover:border-oro focus-visible:border-oro"
              >
                <i className={`fa-solid ${s.icono} text-2xl text-oro`} aria-hidden="true"></i>
                <span className="mt-5 font-display text-3xl">{s.titulo}</span>
                <span className="mt-2 text-suave">{s.texto}</span>
                <span className="mt-6 text-xs tracking-[0.22em] text-oro-oscuro uppercase">
                  Entrar <i className="fa-solid fa-arrow-right ml-1 transition-transform group-hover:translate-x-1" aria-hidden="true"></i>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default AdminInicio;
