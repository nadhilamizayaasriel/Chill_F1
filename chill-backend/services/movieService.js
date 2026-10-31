import pool from "../config/db.js";

// 1. SELECT: mengambil semua film
export async function getAllMovies() {
  const [rows] = await pool.query(
    "SELECT * FROM movies ORDER BY id DESC"
  );

  return rows;
}

// 2. SELECT: mengambil satu film berdasarkan ID
export async function getMovieById(id) {
  const [rows] = await pool.execute(
    "SELECT * FROM movies WHERE id = ?",
    [id]
  );

  return rows[0] || null;
}

// 3. INSERT: menambahkan film
export async function createMovie(movie) {
  const { title, poster_path, release_date, rating } = movie;

  const [result] = await pool.execute(
    `INSERT INTO movies
      (title, poster_path, release_date, rating)
     VALUES (?, ?, ?, ?)`,
    [
      title,
      poster_path ?? null,
      release_date || null,
      rating ?? null,
    ]
  );

  return getMovieById(result.insertId);
}

// 4. UPDATE: mengubah film berdasarkan ID
export async function updateMovie(id, movie) {
  const allowedFields = [
    "title",
    "poster_path",
    "release_date",
    "rating",
  ];

  const fields = Object.keys(movie).filter((field) =>
    allowedFields.includes(field)
  );

  if (fields.length === 0) {
    return null;
  }

  const values = fields.map((field) => movie[field]);

  const setClause = fields
    .map((field) => `\`${field}\` = ?`)
    .join(", ");

  await pool.execute(
    `UPDATE movies SET ${setClause} WHERE id = ?`,
    [...values, id]
  );

  return getMovieById(id);
}

// 5. DELETE: menghapus film berdasarkan ID
export async function deleteMovie(id) {
  const [result] = await pool.execute(
    "DELETE FROM movies WHERE id = ?",
    [id]
  );

  return result.affectedRows > 0;
}
