import Swal from "sweetalert2";
import { avisos } from "./avisos";

const estilo = {
  background: "#161d1a",
  color: "#efe8da",
  confirmButtonColor: "#a8843a",
  cancelButtonColor: "#4a4740",
  denyButtonColor: "#7a2432",
};

const escapar = (texto) =>
  String(texto).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export const avisoExito = (titulo, mensaje) => avisos.exito(titulo, mensaje);
export const avisoAdvertencia = (titulo, mensaje) => avisos.advertencia(titulo, mensaje);
export const avisoError = (info) => avisos.error(info.mensaje, info.accion);

export const confirmar = async ({ titulo, texto, boton }) => {
  const respuesta = await Swal.fire({
    ...estilo,
    icon: "warning",
    title: titulo,
    text: texto,
    showCancelButton: true,
    confirmButtonText: boton,
    cancelButtonText: "Cancelar",
    reverseButtons: true,
    focusCancel: true,
  });
  return respuesta.isConfirmed;
};

export const mostrarError = async (info, reintentar) => {
  const detalles = info.detalles?.length
    ? `<ul style="text-align:left;margin-top:10px">${info.detalles.map((d) => `<li>• ${escapar(d)}</li>`).join("")}</ul>`
    : "";
  const respuesta = await Swal.fire({
    ...estilo,
    icon: "error",
    title: info.titulo,
    html: `<p>${escapar(info.mensaje)}</p>${info.accion ? `<p style="margin-top:6px;opacity:.75">${escapar(info.accion)}</p>` : ""}${detalles}`,
    confirmButtonText: "Cerrar",
    showDenyButton: Boolean(info.reintentable && reintentar),
    denyButtonText: "Reintentar",
  });
  if (respuesta.isDenied) reintentar();
};
