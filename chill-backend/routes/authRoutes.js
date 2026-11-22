import { Router } from "express";
import {
  registerUser,
  loginUser,
  verifyEmail,
} from "../services/authService.js";

const router = Router();

router.post("/register", async (req, res) => {
  try {
    const { fullname, username, password, email } = req.body;

    // Validasi input
    if (!fullname || !username || !password || !email) {
      return res.status(400).json({
        message: "Semua field wajib diisi.",
      });
    }

    // Registrasi user
    const user = await registerUser({
      fullname,
      username,
      password,
      email,
    });

    return res.status(201).json({
      message: "Registrasi berhasil.",
      data: user,
    });
  } catch (error) {
    console.error(error);

    // Username atau email sudah digunakan
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        message: "Username atau email sudah digunakan.",
      });
    }

    return res.status(500).json({
      message: "Registrasi gagal.",
    });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email dan password wajib diisi.",
      });
    }

    const user = await loginUser(email, password);

    if (!user) {
      return res.status(401).json({
        message: "Email atau password salah.",
      });
    }

    return res.status(200).json({
      message: "Login berhasil.",
      data: user,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Login gagal.",
    });
  }
});

router.get("/verifikasi-email", async (req, res) => {
  try {
    const { token } = req.query;

    if (!token) {
      return res.status(400).json({
        message: "Token verifikasi wajib disertakan.",
      });
    } 

    const verified = await verifyEmail(token);

    if (!verified) {
      return res.status(400).json({
        message: "Invalid Verification Token",
      });
    }

    return res.status(200).json({
      message: "Email verified successfully",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Gagal melakukan verifikasi email.",
    });
  }
});

export default router;