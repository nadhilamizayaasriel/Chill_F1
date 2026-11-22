import nodemailer from "nodemailer";
import "dotenv/config";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendVerificationEmail(email, token) {
  const verificationLink =
    `http://localhost:3000/api/auth/verifikasi-email?token=${token}`;

  try {
    console.log("Sedang mengirim email ke:", email);

    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Verifikasi Email Chill App",
      html: `
        <h2>Selamat datang di Chill App!</h2>
        <p>Terima kasih sudah melakukan registrasi.</p>
        <p>Klik link berikut untuk memverifikasi email kamu:</p>
        <a href="${verificationLink}">
          Verifikasi Email
        </a>
      `,
    });

    console.log("Email berhasil dikirim!");
    console.log("Message ID:", info.messageId);
    console.log("Email diterima:", info.accepted);
    console.log("Email ditolak:", info.rejected);

    return info;

  } catch (error) {
    console.error("GAGAL MENGIRIM EMAIL");
    console.error("Kode error:", error.code);
    console.error("Pesan error:", error.message);

    throw error;
  }
}