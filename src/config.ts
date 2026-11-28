// ============================================================
// config.ts - Membaca environment variables dari file .env
// ============================================================
import type { AppConfig } from "./types";

// Vite mengganti import.meta.env.VITE_* dengan nilai asli saat build.
// Nilai di sini TERLIHAT publik di browser, jadi hanya isi data non-rahasia.
export const config: AppConfig = {
  name: import.meta.env.VITE_APP_NAME ?? "Daftar Tugas Kuliah",
  version: import.meta.env.VITE_APP_VERSION ?? "0.0.0",
  author: import.meta.env.VITE_APP_AUTHOR ?? "-",
};
