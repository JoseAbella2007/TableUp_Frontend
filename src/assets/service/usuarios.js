import api from "./api";

export const obtenerUsuarios = async (pagina = 1) => {
const respuesta = await api.get(`/admin/usuarios?pagina=${pagina}`);
return respuesta.data;
};

export const actualizarUsuario = async (id, datos) => {
const respuesta = await api.put(`/admin/usuarios/${id}`, datos);
return respuesta.data;
};

export const cambiarEstadoUsuario = async (id, estado) => {
const respuesta = await api.patch(`/admin/usuarios/${id}/estado`, {
    estado,
});

return respuesta.data;
};

export const eliminarUsuario = async (id) => {
const respuesta = await api.delete(`/admin/usuarios/${id}`);
return respuesta.data;
};