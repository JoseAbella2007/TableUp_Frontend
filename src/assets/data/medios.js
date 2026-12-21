const CLOUD = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "lvsfgiej";
const BASE = `https://res.cloudinary.com/${CLOUD}`;

export const hayCloudinary = Boolean(CLOUD);

export const urlImagen = (id, ancho = 1600) => `${BASE}/image/upload/f_auto,q_auto,c_limit,w_${ancho}/${id}`;

export const srcSetImagen = (id, anchos = [640, 1024, 1600, 2400]) =>
  anchos.map((ancho) => `${urlImagen(id, ancho)} ${ancho}w`).join(", ");

export const urlMiniatura = (id, ancho = 800) =>
  `${BASE}/image/upload/f_auto,q_auto,c_fill,ar_4:3,g_auto,w_${ancho}/${id}`;

export const srcSetMiniatura = (id, anchos = [400, 600, 800]) =>
  anchos.map((ancho) => `${urlMiniatura(id, ancho)} ${ancho}w`).join(", ");

export const urlVideo = (id, ancho = 1280) => `${BASE}/video/upload/q_auto,vc_auto,c_limit,w_${ancho}/${id}.mp4`;

export const urlFotoDeVideo = (id, segundo = 2, ancho = 1600) =>
  `${BASE}/video/upload/so_${segundo},f_auto,q_auto,c_limit,w_${ancho}/${id}.jpg`;

export const srcSetFotoDeVideo = (id, segundo = 2, anchos = [640, 1024, 1600, 2400]) =>
  anchos.map((ancho) => `${urlFotoDeVideo(id, segundo, ancho)} ${ancho}w`).join(", ");

export const urlRetrato = (id, ancho = 400) =>
  `${BASE}/image/upload/f_auto,q_auto,c_fill,ar_1:1,g_face,w_${ancho}/${id}`;

export const MEDIOS = {
  hero: {
    video: "4555805-uhd_3840_2160_30fps",
    segundoFoto: 2,
    alt: "Chef emplatando un plato de autor en una cocina a media luz",
  },
};
