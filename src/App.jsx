
import { Routes, Route } from "react-router-dom";

import Home from "./assets/pages/home";
import MisReservas from "./pages/MisReservas";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/mis-reservas" element={<MisReservas />} />
    </Routes>
  );
}

export default App;
