import pool from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import "dotenv/config";

import { v4 as uuidv4 } from "uuid";
import { sendVerificationEmail } from "./emailService.js";

export async function registerUser(user) {
    const { fullname, username, password, email } = user;

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate unique verification token
    const verificationToken = uuidv4();

    // Simpan user dan token ke database
    const [result] = await pool.execute(
        `INSERT INTO users
      (fullname, username, password, email, verification_token, email_verified)
     VALUES (?, ?, ?, ?, ?, FALSE)`,
        [
            fullname,
            username,
            hashedPassword,
            email,
            verificationToken,
        ]
    );

    // Kirim email verifikasi
    // Kirim email verifikasi
    try {
        await sendVerificationEmail(email, verificationToken);
        console.log("Email verifikasi berhasil dikirim");
    } catch (error) {
        console.error("Email gagal dikirim:", error.message);
        await pool.execute(
            "DELETE FROM users WHERE id = ?",
            [result.insertId]
        );

        const registrationError = new Error(
            "Email verifikasi gagal dikirim."
        );
        registrationError.code = "EMAIL_SEND_FAILED";
        throw registrationError;
    }

    return {
        id: result.insertId,
        fullname,
        username,
        email,
        message: "Silakan periksa email untuk verifikasi akun.",
    };
}

export async function loginUser(email, password) {
    // Cari user berdasarkan email
    const [rows] = await pool.execute(
        "SELECT * FROM users WHERE email = ?",
        [email]
    );

    const user = rows[0];

    // Jika user tidak ditemukan
    if (!user) {
        return null;
    }

    // Bandingkan password dengan hash di database
    const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    );

    // Jika password salah
    if (!isPasswordValid) {
        return null;
    }

    if (!user.email_verified) {
        return { emailVerified: false };
    }

    // Buat JWT
    const token = jwt.sign(
        {
            id: user.id,
            email: user.email,
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d",
        }
    );

    return {
        id: user.id,
        fullname: user.fullname,
        username: user.username,
        email: user.email,
        emailVerified: true,
        token,
    };
}

export async function verifyEmail(token) {
    const [rows] = await pool.execute(
        "SELECT * FROM users WHERE verification_token = ?",
        [token]
    );

    const user = rows[0];

    if (!user) {
        return false;
    }

    await pool.execute(
        `UPDATE users
     SET email_verified = TRUE,
         verification_token = NULL
     WHERE id = ?`,
        [user.id]
    );

    return true;
}

export async function deleteAccount(userId) {
    const [result] = await pool.execute(
        "DELETE FROM users WHERE id = ?",
        [userId]
    );

    return result.affectedRows > 0;
}