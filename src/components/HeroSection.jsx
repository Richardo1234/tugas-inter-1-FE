// HeroSection.jsx
import React from "react";
import heroBg from "../assets/Untuk Beranda/tambahan/gambar latihan militer di header.png";
import volumeOffIcon from "../assets/Untuk Beranda/volume-off.png";
import infoIcon from "../assets/Untuk Beranda/tanda_seru.png"; // import gambar
import "../styles/herosection.css";
const HeroSection = () => {
  return (
    <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
      <div className="overlay">
        <div className="hero-content">
          <h1>Duty After School</h1>
          <p className="multiline-ellipsis">
            Sebuah benda tak dikenal mengambil alih dunia. Dalam keputusasaan,
            Departemen Pertahanan mulai merekrut lebih banyak tentara, termasuk
            siswa sekolah menengah. Mereka pun segera menjadi pejuang garis
            depan dalam perang.
          </p>
          <div className="hero-buttons">
            <button className="start-btn">Mulai</button>

            <span className="info-btn">
              <img src={infoIcon} alt="Info Icon" />
              <span>Selengkapnya</span>
            </span>

            <span className="age-limit">18+</span>

            <img src={volumeOffIcon} alt="Volume Off" className="volume" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
