import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";

export async function registerWithBackend(userData) {
  const response = await axios.post(
    `${API_BASE_URL}/auth/register`,
    userData,
  );

  return response.data.data;
}

export async function loginWithBackend(credentials) {
  const response = await axios.post(
    `${API_BASE_URL}/auth/login`,
    credentials,
  );

  return response.data.data;
}

export async function deleteAccountWithBackend(token) {
  const response = await axios.delete(
    `${API_BASE_URL}/auth/me`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return response.data;
}
