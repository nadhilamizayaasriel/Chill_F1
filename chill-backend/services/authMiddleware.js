import jwt from "jsonwebtoken";
import "dotenv/config";

function verifyToken(req, res, next) {
  try {
    // Ambil token dari header Authorization
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        message: "Token tidak ditemukan. Autentikasi gagal.",
      });
    }

    // Format header: Bearer <token>
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Format token tidak valid.",
      });
    }

    // Verifikasi token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Simpan informasi user ke request
    req.user = decoded;

    // Lanjut ke route/controller
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Token tidak valid atau sudah kedaluwarsa.",
    });
  }
}

export default { verifyToken };