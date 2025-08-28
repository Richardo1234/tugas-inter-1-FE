import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import "../styles/auth.css";

// import background dan icon dari folder assets
import registerBg from "../assets/Untuk Halaman Register/latar_belalakng_daftar.jpg";
import eyeOpen from "../assets/Untuk Halaman Login/mata terbuka.png";
import eyeClosed from "../assets/Untuk Halaman Login/eye-off.jpg";
import logo from "../assets/Untuk Halaman Login/Logo (1).png";
import googleIcon from "../assets/Untuk Halaman Login/logo google.png";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault(); // cegah reload
    navigate("/"); // pindah ke halaman login
  };

  return (
    <div
      className="body"
      id="register-body"
      style={{
        backgroundImage: `url(${registerBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
      }}
    >
      <main className="container">
        {/* Header */}
        <div className="header">
          <img className="logo" src={logo} alt="logo" />
          <div className="header-title">
            <h1>Daftar</h1>
            <p>Selamat datang</p>
          </div>
        </div>

        {/* Form */}
        <form className="form-container" onSubmit={handleRegister}>
          {/* Username */}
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

          {/* Password */}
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
              src={showPassword ? eyeOpen : eyeClosed}
              alt="toggle-eye"
              style={{ cursor: "pointer" }}
              onClick={() => setShowPassword(!showPassword)}
            />
          </div>

          {/* Confirm Password */}
          <div className="form-input" id="confirmation-password">
            <label htmlFor="password-confirmation">Konfirmasi Kata Sandi</label>
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="password-confirmation"
              id="password-confirmation"
              placeholder="Masukkan kata sandi"
              required
            />
            <img
              src={showConfirmPassword ? eyeOpen : eyeClosed}
              alt="toggle-eye"
              style={{ cursor: "pointer" }}
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            />
          </div>

          {/* Info tambahan */}
          <div className="form-additional-info">
            <p>
              Sudah punya akun?{" "}
              <Link id="register" to="/">
                Masuk
              </Link>
            </p>
          </div>

          {/* Action */}
          <div className="form-action">
            <button className="button" type="submit">
              Daftar
            </button>
            <p>Atau</p>
            <button type="button">
              <img id="google-icon" src={googleIcon} alt="google-icon" />
              Daftar dengan Google
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default Register;
