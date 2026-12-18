import axios from "axios";

export function hasBackendApi() {
  if (import.meta.env.VITE_API_URL) return true;
  if (typeof window === "undefined") return true;
  return ["localhost", "127.0.0.1"].includes(window.location.hostname);
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  headers: { "Content-Type": "application/json" },
  timeout: 45000,
});

export default api;
