import Hero from "../components/inicio/hero";
import Franja from "../components/inicio/franja";
import CocinaAutor from "../components/inicio/cocina-autor";
import Experiencia from "../components/inicio/experiencia";
import ElLugar from "../components/inicio/el-lugar";
import ComoReservar from "../components/inicio/como-reservar";
import Resenas from "../components/inicio/resenas";
import Ubicacion from "../components/inicio/ubicacion";
import BannerRegistro from "../components/inicio/banner-registro";
import Recorrido from "../components/inicio/recorrido";

const Home = () => {
  return (
    <>
      <Recorrido />
      <Hero />
      <Franja />
      <CocinaAutor />
      <Experiencia />
      <ElLugar />
      <ComoReservar />
      <Resenas />
      <Ubicacion />
      <BannerRegistro />
    </>
  );
};

export default Home;
