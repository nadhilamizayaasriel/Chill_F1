import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const storage = multer.diskStorage({
    destination: (req, file, callback) => {
        callback(null, path.join(__dirname, "../uploads"));
    },

    filename: (req, file, callback) => {
        const extension = path.extname(file.originalname);
        callback(
            null,
            `${Date.now()}-${file.fieldname}${extension}`
        );
    },
});

const fileFilter = (req, file, callback) => {
  console.log({
    originalname: file.originalname,
    mimetype: file.mimetype,
  });

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/jfif",
    "image/pjpeg",
  ];

  if (!allowedTypes.includes(file.mimetype)) {
    return callback(
      new Error(
        `Tipe file tidak didukung: ${file.mimetype}`
      )
    );
  }

  callback(null, true);
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024,
    },
});

export default upload;