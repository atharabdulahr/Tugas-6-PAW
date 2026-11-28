// ============================================================
// types.ts - Contoh penerapan tipe data TypeScript
// ============================================================

// TYPE ALIAS + UNION TYPE:
// "Status" hanya boleh bernilai salah satu dari dua string ini.
// Jika salah ketik (mis. "selesay"), compiler langsung memberi error.
export type Status = "belum" | "selesai";

// Union type lain untuk filter tampilan (menambah opsi "semua")
export type Filter = Status | "semua";

// Union type untuk prioritas tugas
export type Priority = "rendah" | "sedang" | "tinggi";

// INTERFACE: bentuk (kontrak) objek tugas.
// Setiap tugas wajib punya properti berikut dengan tipe yang sudah ditentukan.
export interface Task {
  id: number;          // PRIMITIVE: number
  title: string;       // PRIMITIVE: string
  course: string;      // mata kuliah
  deadline: string;    // format YYYY-MM-DD dari <input type="date">
  priority: Priority;
  status: Status;
  createdAt: number;   // timestamp (ms)
}

// Tipe untuk data form (Task tanpa id, status, createdAt).
// Omit<> adalah utility type bawaan TypeScript.
export type TaskInput = Omit<Task, "id" | "status" | "createdAt">;

// Interface untuk konfigurasi dari file .env
export interface AppConfig {
  name: string;
  version: string;
  author: string;
}
