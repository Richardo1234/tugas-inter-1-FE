import { Routes, Route } from "react-router";
import Daftar from "./pages/Daftar";
import Beranda from "./pages/Beranda";
import Login from "./pages/Login";
import DaftarSaya from "./pages/DaftarSaya";
import Film from "./pages/film";
import Series from "./pages/Series";
import ProfilSaya from "./pages/ProfilSaya";
import UbahPremium from "./pages/UbahPremium";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/daftar" element={<Daftar />} />
      <Route path="/beranda" element={<Beranda />} />
      <Route path="/daftar-saya" element={<DaftarSaya />} />
      <Route path="/film" element={<Film />} />
      <Route path="/series" element={<Series />} />
      <Route path="/profil-saya" element={<ProfilSaya />} />
      <Route path="/ubah-premium" element={<UbahPremium />} />
    </Routes>
  );
}

export default App;
