
import {
    registerUser,
    loginUser,
    verifyEmail
} from "../services/authService.js";

// REGISTER
export async function register(req, res) {
    try {
        const { fullname, username, password, email } = req.body;

        // Validasi input
        if (!fullname || !username || !password || !email) {
            return res.status(400).json({
                message: "Semua field wajib diisi."
            });
        }

        const result = await registerUser({
            fullname,
            username,
            password,
            email
        });

        return res.status(201).json({
            message: "Registrasi berhasil. Silakan verifikasi email.",
            data: result
        });

    } catch (error) {
        console.error("Register Error:", error);

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Email atau username sudah terdaftar."
            });
        }

        return res.status(500).json({
            message: "Registrasi gagal.",
            error: error.message
        });
    }
}

// LOGIN
export async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email dan password wajib diisi."
            });
        }

        const user = await loginUser(email, password);

        if (!user) {
            return res.status(401).json({
                message: "Email atau password salah."
            });
        }

        return res.status(200).json({
            message: "Login berhasil.",
            data: user
        });

    } catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
            message: "Terjadi kesalahan pada server."
        });
    }
}

// EMAIL VERIFICATION
export async function verifyEmailController(req, res) {
    try {
        const { token } = req.query;

        if (!token) {
            return res.status(400).json({
                message: "Verification token wajib diisi."
            });
        }

        const isVerified = await verifyEmail(token);

        if (!isVerified) {
            return res.status(400).json({
                message: "Invalid Verification Token"
            });
        }

        return res.status(200).json({
            message: "Email verified successfully"
        });

    } catch (error) {
        console.error("Verification Error:", error);

        return res.status(500).json({
            message: "Terjadi kesalahan pada server."
        });
    }
}
