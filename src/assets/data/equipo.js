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
    foto: "Retrato_selfie_sobre_fondo_blanco",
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

// Foto de fondo de la frase (el ventanal que da al cerro, en Cloudinary).
export const FOTO_FRASE = "pexels-photo-32560944";

// Tecnologías del proyecto. "color" son las clases de borde, fondo y texto de cada chip.
export const TECNOLOGIAS = [
  { nombre: "React", icono: "fa-brands fa-react", color: "border-[#61dafb]/60 bg-[#61dafb]/10 text-[#13708f]" },
  { nombre: "Node.js", icono: "fa-brands fa-node-js", color: "border-[#3c873a]/50 bg-[#3c873a]/10 text-[#2e6b2c]" },
  { nombre: "Express", icono: "fa-solid fa-server", color: "border-tinta/30 bg-tinta/5 text-tinta" },
  { nombre: "MongoDB", icono: "fa-solid fa-leaf", color: "border-[#47a248]/50 bg-[#47a248]/10 text-[#2f7a31]" },
  { nombre: "Tailwind", icono: "fa-solid fa-wind", color: "border-[#38bdf8]/60 bg-[#38bdf8]/10 text-[#0b6e99]" },
  { nombre: "Cloudinary", icono: "fa-solid fa-cloud", color: "border-[#3448c5]/40 bg-[#3448c5]/10 text-[#3448c5]" },
];
