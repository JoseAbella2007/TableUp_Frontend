// Datos del restaurante en un solo lugar. Los usan el inicio, Contacto y el footer.
// Si cambia un horario o la dirección, se cambia solo acá.
export const RESTAURANTE = {
  nombre: "Ónix",
  direccion: "Av. Mate de Luna 1850",
  ciudad: "San Miguel de Tucumán",
  telefono: "+54 381 400-1850",
  email: "hola@onix.com.ar",
  horarios: [
    { dias: "Martes a sábado", horas: "20:00 a 23:30" },
    { dias: "Domingo", horas: "12:30 a 15:30" },
    { dias: "Lunes", horas: "Cerrado" },
  ],
};

// Redes sociales (de ejemplo). "icono" es la clase de Font Awesome.
export const REDES = [
  { nombre: "Instagram", url: "https://www.instagram.com/", icono: "fa-brands fa-instagram" },
  { nombre: "Facebook", url: "https://www.facebook.com/", icono: "fa-brands fa-facebook-f" },
  { nombre: "WhatsApp", url: "https://wa.me/543814001850", icono: "fa-brands fa-whatsapp" },
];

// Teléfono listo para un link tel: (solo números y el +).
export const TELEFONO_LINK = `tel:${RESTAURANTE.telefono.replace(/[^\d+]/g, "")}`;

// Mapa embebido de Google Maps (no necesita clave) y link para abrir la ruta.
const busqueda = encodeURIComponent(`${RESTAURANTE.direccion}, ${RESTAURANTE.ciudad}`);
export const MAPA_EMBED = `https://www.google.com/maps?q=${busqueda}&output=embed`;
export const MAPA_LINK = `https://www.google.com/maps/search/?api=1&query=${busqueda}`;