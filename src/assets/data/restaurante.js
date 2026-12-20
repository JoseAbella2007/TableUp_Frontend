export const RESTAURANTE = {
  nombre: "Ónix",
  direccion: "Av. Aconquija 3200",
  ciudad: "Yerba Buena, Tucumán",
  referencia: "Al pie del cerro San Javier",
  telefono: "+54 381 400-1850",
  email: "hola@onix.com.ar",
  horarios: [
    { dias: "Martes a sábado", horas: "20:00 a 23:30", semana: [2, 3, 4, 5, 6] },
    { dias: "Domingo", horas: "12:30 a 15:30", semana: [0] },
    { dias: "Lunes", horas: "Cerrado", semana: [1] },
  ],
};

export const diaDeHoy = () => {
  const corto = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    timeZone: "America/Argentina/Buenos_Aires",
  });
  return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(corto);
};

export const REDES = [
  {
    nombre: "Instagram",
    url: "https://www.instagram.com/",
    icono: "fa-brands fa-instagram",
    hover: "hover:border-transparent hover:bg-linear-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] hover:text-white",
  },
  {
    nombre: "Facebook",
    url: "https://www.facebook.com/",
    icono: "fa-brands fa-facebook-f",
    hover: "hover:border-transparent hover:bg-[#1877f2] hover:text-white",
  },
  {
    nombre: "WhatsApp",
    url: "https://wa.me/543814001850",
    icono: "fa-brands fa-whatsapp",
    hover: "hover:border-transparent hover:bg-[#25d366] hover:text-white",
  },
];

export const TELEFONO_LINK = `tel:${RESTAURANTE.telefono.replace(/[^\d+]/g, "")}`;

const busqueda = encodeURIComponent(`${RESTAURANTE.direccion}, ${RESTAURANTE.ciudad}`);
export const MAPA_EMBED = `https://www.google.com/maps?q=${busqueda}&output=embed`;
export const MAPA_LINK = `https://www.google.com/maps/search/?api=1&query=${busqueda}`;
