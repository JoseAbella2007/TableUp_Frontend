import { useReducedMotion } from "framer-motion";
import { MEDIOS, hayCloudinary, urlVideo, urlFotoDeVideo, srcSetFotoDeVideo } from "../../data/medios";

// Fondo del hero: video en loop sin sonido, alojado en Cloudinary.
// Debajo hay una foto sacada del mismo video: se ve mientras el video carga
// y es lo único que se ve si la persona pidió menos movimiento.
// scale-110 agranda un poco el video para esconder las franjas negras que trae arriba y abajo.
const FondoHero = () => {
  const sinMovimiento = useReducedMotion();

  if (!hayCloudinary) return null;

  const { video, segundoFoto, alt } = MEDIOS.hero;

  return (
    <div className="absolute inset-0">
      <img
        src={urlFotoDeVideo(video, segundoFoto)}
        srcSet={srcSetFotoDeVideo(video, segundoFoto)}
        sizes="100vw"
        alt={alt}
        fetchPriority="high"
        className="h-full w-full scale-110 object-cover"
      />

      {!sinMovimiento && (
        <video
          poster={urlFotoDeVideo(video, segundoFoto)}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-110 object-cover"
        >
          {/* En celular baja una versión más liviana del video */}
          <source src={urlVideo(video, 720)} type="video/mp4" media="(max-width: 767px)" />
          <source src={urlVideo(video, 1280)} type="video/mp4" />
        </video>
      )}

      {/* Capas oscuras para que el texto se lea bien encima del video */}
      <div className="absolute inset-0 bg-onix/70 lg:bg-transparent lg:bg-linear-to-r lg:from-onix/95 lg:via-onix/60 lg:to-onix/20"></div>
      <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-onix to-transparent"></div>
    </div>
  );
};

export default FondoHero;
