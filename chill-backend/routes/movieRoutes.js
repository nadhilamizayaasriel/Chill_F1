import { Router } from "express";

import {
  getAllMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
} from "../services/movieService.js";

import authMiddleware from "../services/authMiddleware.js";

const router = Router();

// GET: mengambil semua film
router.get("/", authMiddleware.verifyToken, async (req, res) => {
  try {
    const movies = await getAllMovies(req.query);

    res.status(200).json(movies);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Gagal mengambil data film.",
    });
  }
});

// GET: mengambil film berdasarkan ID
router.get("/:id", authMiddleware.verifyToken, async (req, res) => {
  try {
    const movie = await getMovieById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: "Film tidak ditemukan." });
    }

    res.status(200).json(movie);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gagal mengambil data film." });
  }
});

// POST: menambahkan film
router.post("/",
  authMiddleware.verifyToken,
  async (req, res) => {
    try {
      const { title, poster_path, release_date, rating } = req.body;

      if (!title || typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
          message: "Judul film wajib diisi.",
        });
      }

      const movie = await createMovie({
        title: title.trim(),
        poster_path,
        release_date,
        rating,
      });

      res.status(201).json({
        message: "Film berhasil ditambahkan.",
        data: movie,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Gagal menambahkan film." });
    }
  });

// PATCH: mengubah film berdasarkan ID
router.patch("/:id",
  authMiddleware.verifyToken,
  async (req, res) => {
    try {
      const id = req.params.id;
      const existingMovie = await getMovieById(id);

      if (!existingMovie) {
        return res.status(404).json({ message: "Film tidak ditemukan." });
      }

      const updatedMovie = await updateMovie(id, req.body);

      if (!updatedMovie) {
        return res.status(400).json({
          message: "Tidak ada data valid untuk diubah.",
        });
      }

      res.status(200).json({
        message: "Film berhasil diperbarui.",
        data: updatedMovie,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Gagal memperbarui film." });
    }
  });

// DELETE: menghapus film berdasarkan ID
router.delete("/:id",
  authMiddleware.verifyToken,
  async (req, res) => {
    try {
      const deleted = await deleteMovie(req.params.id);

      if (!deleted) {
        return res.status(404).json({ message: "Film tidak ditemukan." });
      }

      res.status(200).json({ message: "Film berhasil dihapus." });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Gagal menghapus film." });
    }
  });

export default router;
