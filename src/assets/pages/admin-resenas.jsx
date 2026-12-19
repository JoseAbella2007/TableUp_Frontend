import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Encabezado from "../components/common/encabezado";
import EstadoError from "../components/common/estado-error";
import { Estrellas } from "../components/resenas/estrellas";
import {
  obtenerResenasAdmin,
  cambiarVisibilidadResena,
  eliminarResena,
} from "../service/resenasService";
import { analizarError } from "../utils/errores";
import { avisoExito, confirmar, mostrarError } from "../utils/alertas";

const POR_PAGINA = 10;

const fecha = (iso) =>
  new Date(iso).toLocaleDateString("es-AR", { day: "2-digit", month: "2-digit", year: "numeric" });

// Panel admin › Reseñas: ver todas (visibles y ocultas), ocultar/mostrar y eliminar con confirmación.
const AdminResenas = () => {
  const [resenas, setResenas] = useState([]);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [total, setTotal] = useState(0);
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState(null);
  const [procesandoId, setProcesandoId] = useState(null);

  const pedir = (numero) =>
    obtenerResenasAdmin({ pagina: numero, limite: POR_PAGINA })
      .then((datos) => {
        // Si se borró la última de una página, volvemos a la anterior.
        if (datos.resenas.length === 0 && numero > 1) return pedir(numero - 1);
        setResenas(datos.resenas);
        setPagina(Number(datos.pagina) || 1);
        setTotalPaginas(Math.max(1, datos.totalPaginas));
        setTotal(datos.total);
      })
      .catch((error) => setErrorCarga(analizarError(error)))
      .finally(() => setCargando(false));

  useEffect(() => {
    pedir(1);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Vuelve a pedir una página mostrando "Cargando…".
  const traer = (numero) => {
    setCargando(true);
    setErrorCarga(null);
    return pedir(numero);
  };

  const manejarError = async (error) => {
    const info = analizarError(error);
    if (info.estado === 401) return; // api.js ya cerró la sesión y mandó al login
    await mostrarError(info);
    if (info.estado === 404) traer(pagina);
  };

  const cambiarVisibilidad = async (resena) => {
    const ocultar = resena.visible;
    const ok = await confirmar({
      titulo: ocultar ? "¿Ocultar esta reseña?" : "¿Volver a mostrar esta reseña?",
      texto: ocultar
        ? `La reseña de ${resena.nombre} deja de verse en la página principal. Podés volver a mostrarla cuando quieras.`
        : `La reseña de ${resena.nombre} vuelve a aparecer en la página principal.`,
      boton: ocultar ? "Sí, ocultar" : "Sí, mostrar",
    });
    if (!ok) return;

    setProcesandoId(resena._id);
    try {
      await cambiarVisibilidadResena(resena._id, !resena.visible);
      setResenas((lista) => lista.map((r) => (r._id === resena._id ? { ...r, visible: !r.visible } : r)));
      avisoExito(ocultar ? "Reseña oculta" : "Reseña visible");
    } catch (error) {
      await manejarError(error);
    } finally {
      setProcesandoId(null);
    }
  };

  const eliminar = async (resena) => {
    const ok = await confirmar({
      titulo: "¿Eliminar esta reseña?",
      texto: `Se va a borrar la reseña de ${resena.nombre} y no se puede deshacer. Si solo querés que no se vea, ocultala.`,
      boton: "Sí, eliminar",
    });
    if (!ok) return;

    setProcesandoId(resena._id);
    try {
      await eliminarResena(resena._id);
      avisoExito("Reseña eliminada");
      await traer(pagina);
    } catch (error) {
      await manejarError(error);
    } finally {
      setProcesandoId(null);
    }
  };

  const ocultas = resenas.filter((r) => !r.visible).length;

  return (
    <section className="tema-oscuro min-h-[70vh] px-4 py-16 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <Encabezado
          principal
          etiqueta="Panel de administración"
          titulo="Reseñas"
          destacado="de los comensales."
          bajada="Ocultá las que no correspondan o eliminá las que sean spam. Las ocultas no se ven en la página principal."
        />

        {cargando && (
          <p role="status" className="mt-12 text-suave">
            <i className="fa-solid fa-spinner fa-spin mr-2" aria-hidden="true"></i> Cargando reseñas…
          </p>
        )}

        {!cargando && errorCarga && <EstadoError info={errorCarga} onReintentar={() => traer(pagina)} />}

        {!cargando && !errorCarga && total === 0 && (
          <div className="mt-12 border border-dashed border-oro/40 p-10 text-center">
            <p className="font-display text-3xl">Todavía no hay reseñas</p>
            <p className="mt-2 text-suave">Cuando los comensales dejen su opinión, la vas a ver acá.</p>
          </div>
        )}

        {!cargando && !errorCarga && total > 0 && (
          <>
            <p className="mt-10 text-sm text-suave">
              {total} {total === 1 ? "reseña" : "reseñas"} en total
              {ocultas > 0 && ` · ${ocultas} ${ocultas === 1 ? "oculta" : "ocultas"} en esta página`}
            </p>

            <ul className="mt-4 grid gap-4">
              <AnimatePresence initial={false}>
                {resenas.map((r) => (
                  <motion.li
                    key={r._id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    className={`grid gap-4 border p-5 transition-colors md:grid-cols-[1fr_auto] md:items-start ${
                      r.visible ? "border-oro/30 bg-onix-claro" : "border-dashed border-oro/20 bg-onix/60 opacity-75"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <p className="font-display text-2xl">{r.nombre}</p>
                        <Estrellas valor={r.estrellas} tamano="text-sm" />
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] tracking-[0.15em] uppercase ${
                            r.visible ? "bg-salvia/20 text-salvia" : "bg-[#e07a6a]/15 text-[#e07a6a]"
                          }`}
                        >
                          {r.visible ? "Visible" : "Oculta"}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-niebla">
                        {r.correo && <span className="break-all">{r.correo} · </span>}
                        <time dateTime={r.fecha}>{fecha(r.fecha)}</time>
                      </p>
                      <p className="mt-3 text-suave">{r.comentario}</p>
                    </div>

                    <div className="flex flex-wrap gap-2 md:flex-col">
                      <button
                        type="button"
                        onClick={() => cambiarVisibilidad(r)}
                        disabled={procesandoId !== null}
                        aria-label={`${r.visible ? "Ocultar" : "Mostrar"} la reseña de ${r.nombre}`}
                        className="btn px-4 py-2.5 text-xs disabled:opacity-50"
                      >
                        <i className={`fa-regular ${r.visible ? "fa-eye-slash" : "fa-eye"}`} aria-hidden="true"></i>
                        {r.visible ? "Ocultar" : "Mostrar"}
                      </button>
                      <button
                        type="button"
                        onClick={() => eliminar(r)}
                        disabled={procesandoId !== null}
                        aria-label={`Eliminar la reseña de ${r.nombre}`}
                        className="btn border-[#e07a6a]/60 px-4 py-2.5 text-xs text-[#e07a6a] disabled:opacity-50"
                      >
                        <i className="fa-regular fa-trash-can" aria-hidden="true"></i> Eliminar
                      </button>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>

            {totalPaginas > 1 && (
              <nav aria-label="Páginas de reseñas" className="mt-8 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => traer(pagina - 1)}
                  disabled={pagina === 1}
                  className="btn px-4 py-2.5 disabled:opacity-40"
                >
                  <i className="fa-solid fa-arrow-left" aria-hidden="true"></i> Anterior
                </button>
                <span className="text-sm text-suave" aria-live="polite">
                  Página {pagina} de {totalPaginas}
                </span>
                <button
                  type="button"
                  onClick={() => traer(pagina + 1)}
                  disabled={pagina === totalPaginas}
                  className="btn px-4 py-2.5 disabled:opacity-40"
                >
                  Siguiente <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                </button>
              </nav>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default AdminResenas;
