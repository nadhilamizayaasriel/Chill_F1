import express from "express";
import cors from "cors";
import "dotenv/config";
import pool from "./config/db.js";
import movieRoutes from "./routes/movieRoutes.js";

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
