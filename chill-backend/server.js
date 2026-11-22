import express from "express";
import cors from "cors";
import "dotenv/config";
import pool from "./config/db.js";
import movieRoutes from "./routes/movieRoutes.js";
import authRoutes from "./routes/authRoutes.js";

// import path from "path";
// import { fileURLToPath } from "url";
import uploadRoutes from "./routes/uploadRoutes.js";
import multer from "multer";

const app = express();

app.use(cors());
app.use(express.json());


// Endpoint untuk mengecek server
app.get("/", (req, res) => {
  res.json({
    message: "Chill Backend API berjalan!",
  });
});

// Endpoint CRUD film
app.use("/api/movies", movieRoutes);
//endpoint untuk registrasi dan login user
app.use("/api/auth", authRoutes);
// Endpoint untuk upload file
app.use("/api/upload", uploadRoutes);

// app.use((error, req, res, next) => {
//   if (error instanceof multer.MulterError || error.message) {
//     return res.status(400).json({
//       message: error.message,
//     });
//   }

//   next(error);
// });

app.use((error, req, res, next) => {
  console.error("Server Error:", error);

  if (error instanceof multer.MulterError) {
    return res.status(400).json({
      message: error.message,
    });
  }

  return res.status(500).json({
    message: "Internal Server Error",
  });
});

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    const connection = await pool.getConnection();

    console.log("Berhasil terhubung ke MySQL!");

    connection.release();

    app.listen(PORT, () => {
      console.log(`Server berjalan di http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Gagal terhubung ke MySQL:", error.message);
  }
}

startServer();