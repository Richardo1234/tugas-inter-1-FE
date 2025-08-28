import React, { useState } from "react";
import { useNavigate, Link } from "react-router";
import "../styles/auth.css";

// import gambar dari assets
import MataTertutup from "../assets/Untuk Halaman Login/eye-off.jpg";
import MataTerbuka from "../assets/Untuk Halaman Login/mata terbuka.png";
import bgLogin from "../assets/Untuk Halaman Login/latar_belakang.jpg"; // background login
import Logo from "../assets/Untuk Halaman Login/Logo (1).png"; // logo
import GoogleIcon from "../assets/Untuk Halaman Login/logo google.png"; // google icon

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/beranda"); // pindah ke halaman beranda
  };

  return (
    <div
      className="bg"
      style={{
        backgroundImage: `url(${bgLogin})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <main className="container">
        {/* header */}
        <div className="header">
          <img className="logo" src={Logo} alt="logo" />
          <div className="header-title">
            <h1>Masuk</h1>
            <p>Selamat datang kembali!</p>
          </div>
        </div>

        {/* form */}
        <form onSubmit={handleSubmit} className="form-container">
          <div className="form-input">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              name="username"
              id="username"
              placeholder="Masukkan username"
              required
            />
          </div>

          <div className="form-input">
            <label htmlFor="password">Kata Sandi</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              id="password"
              placeholder="Masukkan kata sandi"
              required
            />
            <img
              src={showPassword ? MataTerbuka : MataTertutup}
              alt={showPassword ? "eye-on" : "eye-off"}
              onClick={togglePassword}
              style={{ cursor: "pointer", width: "24px", marginLeft: "8px" }}
            />
          </div>

          <div className="form-additional-info">
            <p>
              Belum punya akun?{" "}
              <Link id="register" to="/daftar">
                Daftar
              </Link>
            </p>
            <a href="#">Lupa kata sandi?</a>
          </div>

          <div className="form-action">
            <button className="button" type="submit">
              Masuk
            </button>
            <p>Atau</p>
            <button type="button">
              <img id="google-icon" src={GoogleIcon} alt="google-icon" />
              Masuk dengan Google
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default Login;
