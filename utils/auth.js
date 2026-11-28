import {
  updateUser,
} from "../services/api/userApi";
import {
  deleteAccountWithBackend,
  loginWithBackend,
  registerWithBackend,
} from "../services/api/authApi";

const CURRENT_USER_KEY = "chill_current_user";

// =========================
// CREATE USER
// =========================

export async function registerUser(userData) {
  try {
    const user = await registerWithBackend(userData);

    return {
      success: true,
      user,
    };
  } catch (error) {
    console.error("Register error:", error);

    return {
      success: false,
      message:
        error.response?.data?.message ??
        "Terjadi kesalahan saat membuat akun.",
    };
  }
}

// =========================
// LOGIN
// =========================

export async function loginUser(email, password) {
  try {
    const user = await loginWithBackend({ email, password });

    localStorage.setItem(
      CURRENT_USER_KEY,
      JSON.stringify(user),
    );

    return {
      success: true,
      user,
    };
  } catch (error) {
    console.error("Login error:", error);

    return {
      success: false,
      message:
        error.response?.data?.message ??
        "Gagal menghubungkan ke server.",
    };
  }
}

// =========================
// CURRENT USER
// =========================

export function getCurrentUser() {
  const user = localStorage.getItem(CURRENT_USER_KEY);

  if (!user) {
    return null;
  }

  return JSON.parse(user);
}

// =========================
// DELETE USER
// =========================

export async function deleteCurrentUser() {
  const currentUser = getCurrentUser();

  if (!currentUser) {
    return {
      success: false,
      message: "User belum login.",
    };
  }

  if (!currentUser.token) {
    return {
      success: false,
      message: "Sesi login tidak valid. Silakan login kembali.",
    };
  }

  try {
    await deleteAccountWithBackend(currentUser.token);

    localStorage.removeItem(CURRENT_USER_KEY);

    return {
      success: true,
    };
  } catch (error) {
    console.error("Delete account error:", error);

    return {
      success: false,
      message:
        error.response?.data?.message ??
        "Gagal menghapus akun.",
    };
  }
}

// =========================
// UPDATE USER
// =========================

export async function updateCurrentUser(updatedData) {
  const currentUser = getCurrentUser();

  if (!currentUser) {
    return {
      success: false,
      message: "User belum login.",
    };
  }

  try {
    const updatedUser = await updateUser(
      currentUser.id,
      {
        ...currentUser,
        ...updatedData,
      },
    );

    localStorage.setItem(
      CURRENT_USER_KEY,
      JSON.stringify(updatedUser),
    );

    return {
      success: true,
      user: updatedUser,
    };
  } catch (error) {
    console.error("Update error:", error);

    return {
      success: false,
      message: "Terjadi kesalahan saat update profil.",
    };
  }
}

// =========================
// LOGOUT
// =========================

export function logoutUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
}