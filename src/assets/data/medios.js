// Fotos y videos del sitio, alojados en Cloudinary.
// El "cloud name" se puede configurar en el .env (VITE_CLOUDINARY_CLOUD_NAME). No es secreto:
// si no está, se usa el de la cuenta del proyecto, así las fotos se ven igual en todas las compus.
const CLOUD = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "lvsfgiej";
const BASE = `https://res.cloudinary.com/${CLOUD}`;

export const hayCloudinary = Boolean(CLOUD);

// Transformaciones de Cloudinary en la URL:
// f_auto = mejor formato para cada navegador (WebP/AVIF) · q_auto = comprime sin que se note
// c_limit,w_N = achica hasta N px de ancho (nunca agranda)
export const urlImagen = (id, ancho = 1600) => `${BASE}/image/upload/f_auto,q_auto,c_limit,w_${ancho}/${id}`;

// srcSet: el navegador elige el tamaño justo según la pantalla (un celular no baja la foto de 2400 px).
export const srcSetImagen = (id, anchos = [640, 1024, 1600, 2400]) =>
  anchos.map((ancho) => `${urlImagen(id, ancho)} ${ancho}w`).join(", ");

// Miniatura recortada a 4:3 (c_fill + ar_4:3). g_auto elige solo la parte importante de la foto.
export const urlMiniatura = (id, ancho = 800) =>
  `${BASE}/image/upload/f_auto,q_auto,c_fill,ar_4:3,g_auto,w_${ancho}/${id}`;

export const srcSetMiniatura = (id, anchos = [400, 600, 800]) =>
  anchos.map((ancho) => `${urlMiniatura(id, ancho)} ${ancho}w`).join(", ");

// vc_auto = mejor códec de video para cada navegador.
export const urlVideo = (id, ancho = 1280) => `${BASE}/video/upload/q_auto,vc_auto,c_limit,w_${ancho}/${id}.mp4`;

// Foto sacada de un cuadro del video (so_N = segundo N). Sirve de imagen de respaldo.
export const urlFotoDeVideo = (id, segundo = 2, ancho = 1600) =>
  `${BASE}/video/upload/so_${segundo},f_auto,q_auto,c_limit,w_${ancho}/${id}.jpg`;

export const srcSetFotoDeVideo = (id, segundo = 2, anchos = [640, 1024, 1600, 2400]) =>
  anchos.map((ancho) => `${urlFotoDeVideo(id, segundo, ancho)} ${ancho}w`).join(", ");

// Retrato cuadrado (ar_1:1). g_face centra el recorte en la cara de la persona.
export const urlRetrato = (id, ancho = 400) =>
  `${BASE}/image/upload/f_auto,q_auto,c_fill,ar_1:1,g_face,w_${ancho}/${id}`;

// Public IDs de cada archivo en Cloudinary (el nombre que muestra la Media Library).
export const MEDIOS = {
  hero: {
    video: "4555805-uhd_3840_2160_30fps",
    segundoFoto: 2,
    alt: "Chef emplatando un plato de autor en una cocina a media luz",
  },
};
