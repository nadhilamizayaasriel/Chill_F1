import { Router } from "express";
import upload from "../services/uploadService.js";
import authMiddleware from "../services/authMiddleware.js";

const router = Router();

router.post(
  "/",
  authMiddleware.verifyToken,
  upload.single("image"),
  (req, res) => {
    if (!req.file) {
      return res.status(400).json({
        message: "File image wajib dikirim.",
      });
    }

    return res.status(201).json({
      message: "File berhasil diupload.",
      data: {
        filename: req.file.filename,
        path: `/uploads/${req.file.filename}`,
      },
    });
  }
);

export default router;