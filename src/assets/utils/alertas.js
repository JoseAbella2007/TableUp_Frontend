import Swal from "sweetalert2";

// Alertas de SweetAlert2 con los colores de Ónix.
const estilo = {
  background: "#161d1a",
  color: "#efe8da",
  confirmButtonColor: "#a8843a",
  cancelButtonColor: "#4a4740",
  denyButtonColor: "#7a2432",
};

// Escapa el texto para poder mostrarlo dentro de "html" sin riesgo.
const escapar = (texto) =>
  String(texto).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export const avisoExito = (titulo) =>
  Swal.fire({
    ...estilo,
    toast: true,
    position: "top-end",
    icon: "success",
    title: titulo,
    showConfirmButton: false,
    timer: 2600,
    timerProgressBar: true,
  });

export const avisoAdvertencia = (titulo) =>
  Swal.fire({
    ...estilo,
    toast: true,
    position: "top-end",
    icon: "warning",
    title: titulo,
    showConfirmButton: false,
    timer: 3500,
    timerProgressBar: true,
  });

// Devuelve true si la persona confirma.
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

// Muestra un error ya analizado (utils/errores.js). Si se puede reintentar
// y se pasa la función "reintentar", agrega el botón "Reintentar".
export const mostrarError = async (info, reintentar) => {
  const detalles = info.detalles?.length
    ? `<ul style="text-align:left;margin-top:10px">${info.detalles.map((d) => `<li>• ${escapar(d)}</li>`).join("")}</ul>`
    : "";
  const respuesta = await Swal.fire({
    ...estilo,
    icon: "error",
    title: info.titulo,
    html: `<p>${escapar(info.mensaje)}</p>${detalles}`,
    confirmButtonText: "Cerrar",
    showDenyButton: Boolean(info.reintentable && reintentar),
    denyButtonText: "Reintentar",
  });
  if (respuesta.isDenied) reintentar();
};
