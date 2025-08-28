import React from "react";
import { Link, useNavigate } from "react-router";
import logoImg from "../assets/Untuk Beranda/tambahan/Vector.png";
import userIcon from "../assets/Untuk Beranda/tambahan/ikon masuk pengunjung.png";
import arrowIcon from "../assets/Untuk Beranda/tambahan/Vector (1).png";
import profilIcon from "../assets/Untuk Beranda/tambahan/profil saya.png";
import logoutIcon from "../assets/Untuk Beranda/tambahan/login-variant.png";

import "../styles/navbar.css";

function Navbar() {
  const navigate = useNavigate();

  return (
    <header className="navbar">
      <div className="nav-left">
        <span className="logo">
          <img src={logoImg} alt="Logo" />
        </span>
        <span className="chill">
          <strong>CHILL</strong>
        </span>
        <Link to="/series">Series</Link>
        <Link to="/film">Film</Link>
        <Link to="/daftar-saya">Daftar Saya</Link>
      </div>

      <div className="nav-right">
        <div className="profile-container">
          <label htmlFor="dropdown-toggle" className="profile-label">
            <img src={userIcon} alt="User" className="profile-icon" />
            <span className="arrow">
              <img src={arrowIcon} alt="arrow" />
            </span>
          </label>
          <input type="checkbox" id="dropdown-toggle" hidden />
          <div className="dropdown">
            <Link
              to="/profil-saya"
              className="profile-link"
              style={{ color: "blue" }}
            >
              <img src={profilIcon} alt="Profil" /> Profil Saya
            </Link>
            <Link to="/ubah-premium">
              <span className="white-star-1">&#9733;</span> Ubah Premium
            </Link>
            <a href="#" onClick={() => navigate("/")} className="logout-link">
              <span className="logout-icon">
                <img src={logoutIcon} alt="Logout" />
              </span>
              <span className="logout-text">Keluar</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
