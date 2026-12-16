import { useEffect, useState } from "react";
import { obtenerUsuarios } from "../services/authService";

const AdminUsuarios = () => {
const [usuarios, setUsuarios] = useState([]);
const [cargando, setCargando] = useState(true);
const [error, setError] = useState("");

useEffect(() => {
    const cargarUsuarios = async () => {
    try {
        const respuesta = await obtenerUsuarios();

        setUsuarios(
        Array.isArray(respuesta)
            ? respuesta
            : respuesta.usuarios || []
        );
    } catch (error) {
        setError("No se pudieron cargar los usuarios");
    } finally {
        setCargando(false);
    }
    };

    cargarUsuarios();
}, []);

if (cargando) {
    return <p>Cargando usuarios...</p>;
}

if (error) {
    return <p>{error}</p>;
}

return (
    <main>
    <h1>Gestión de usuarios</h1>

    <table>
        <thead>
        <tr>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Rol</th>
            <th>Estado</th>
        </tr>
        </thead>

        <tbody>
        {usuarios.length === 0 ? (
            <tr>
            <td colSpan="4">
                No hay usuarios registrados.
            </td>
            </tr>
        ) : (
            usuarios.map((usuario) => (
            <tr key={usuario._id}>
                <td>{usuario.nombre}</td>
                <td>{usuario.correo}</td>
                <td>{usuario.rol}</td>
                <td>{usuario.estado}</td>
            </tr>
            ))
        )}
        </tbody>
    </table>
    </main>
);
};

export default AdminUsuarios;