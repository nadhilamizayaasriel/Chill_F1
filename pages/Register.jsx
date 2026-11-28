import ChillLogo from "../components/ChillLogo";
import InputField from "../components/InputField";
import PasswordField from "../components/PasswordField";
import AuthButton from "../components/AuthButton";
import GoogleBtn from "../components/GoogleBtn";

import "../css/register.css";

import { registerUser } from "../utils/auth";

function Register() {
  async function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);

    const fullname = formData.get("fullname");
    const username = formData.get("username");
    const email = formData.get("email");
    const password = formData.get("password");
    const confirmPassword =
      formData.get("confirmPassword");

    if (password !== confirmPassword) {
      alert("Kata sandi tidak sama.");
      return;
    }

    const result = await registerUser({
      fullname,
      username,
      email,
      password,
    });

    if (!result.success) {
      alert(result.message);
      return;
    }

    alert(
      "Pendaftaran berhasil! Silakan verifikasi email sebelum login.",
    );
  }

  return (
    <main className="Register-page">
      <div className="Register-card">
        <ChillLogo />

        <div className="group-text">
          <h1>Daftar</h1>
          <p>Selamat datang</p>
        </div>

        <form onSubmit={handleSubmit}>
          <InputField
            label="Nama Lengkap"
            placeholder="Masukkan nama lengkap"
            name="fullname"
          />

          <InputField
            label="Username"
            placeholder="Masukkan username"
            name="username"
          />

          <InputField
            label="Email"
            placeholder="Masukkan email"
            name="email"
            type="email"
          />

          <PasswordField
            label="Kata Sandi"
            placeholder="Masukkan kata sandi"
            name="password"
          />

          <PasswordField
            label="Konfirmasi Kata Sandi"
            placeholder="Konfirmasi kata sandi"
            name="confirmPassword"
          />

          <div className="auth-links">
            <span>
              Sudah punya akun?{" "}
              <a
                className="register-link"
                href="/login"
              >
                Masuk
              </a>
            </span>

            <a
              className="forgot-password-link"
              href="/forgot-password"
            >
              Lupa kata sandi?
            </a>
          </div>

          <AuthButton>Daftar</AuthButton>
        </form>

        <p>Atau</p>

        <GoogleBtn />
      </div>
    </main>
  );
}

export default Register;