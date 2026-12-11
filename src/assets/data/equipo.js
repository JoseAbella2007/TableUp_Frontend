// Equipo que hizo TableUp (página Quiénes somos).
// "foto" es el Public ID en Cloudinary. Si está en null, se muestran las iniciales.
// "github" es opcional: si está en null, no se muestra el link.
export const EQUIPO = [
  {
    nombre: "José Abella",
    rol: "Líder técnico y desarrollador",
    descripcion: "Diseñó la arquitectura del back y la autenticación, y revisa el código de todo el equipo.",
    foto: "jose",
    github: "https://github.com/JoseAbella2007",
  },
  {
    nombre: "Nicolás Brizuela",
    rol: "Desarrollador",
    descripcion: "Construyó el flujo de reservas: el formulario, la disponibilidad y la sección Mis reservas.",
    foto: null, // falta que Nicolás pase su foto
    github: null, // falta que Nicolás pase su GitHub
  },
  {
    nombre: "Pilar Molina",
    rol: "Scrum Master y desarrolladora",
    descripcion: "Organiza los sprints y las dailies, y desarrolló la página principal, la galería y el panel de mesas.",
    foto: "pilar",
    github: "https://github.com/mdpilarmolina",
  },
];

// Foto de la sección "El proyecto" (ya está en Cloudinary).
export const FOTO_PROYECTO = {
  id: "pexels-roman-odintsov-11025241",
  alt: "Mesa larga puesta bajo un árbol en el patio de Ónix, de noche, iluminada por faroles",
};
