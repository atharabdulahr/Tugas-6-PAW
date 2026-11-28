// ============================================================
// utils.ts - Contoh GENERICS sederhana
// ============================================================
import type { Task, Filter } from "./types";

// GENERIC FUNCTION #1:
// <T> adalah "tipe penampung". Fungsi ini bekerja untuk tipe apa pun,
// dan TypeScript tetap tahu hasilnya bertipe T (bukan any).
export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

// GENERIC FUNCTION #2: mengelompokkan array berdasarkan nilai suatu properti.
// K extends keyof T artinya K harus berupa nama properti milik T.
export function countBy<T, K extends keyof T>(items: T[], key: K): Record<string, number> {
  const result: Record<string, number> = {};
  for (const item of items) {
    const group = String(item[key]);
    result[group] = (result[group] ?? 0) + 1;
  }
  return result;
}

// Memfilter array Task berdasarkan status (memakai union type Filter)
export function filterTasks(tasks: Task[], filter: Filter): Task[] {
  return filter === "semua" ? tasks : tasks.filter((t) => t.status === filter);
}

// Format tanggal ke gaya Indonesia, mis. "28 Nov 2026"
export function formatDate(iso: string): string {
  if (!iso) return "Tanpa tenggat";
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

// Cek apakah tenggat sudah lewat (hanya relevan untuk tugas yang belum selesai)
export function isOverdue(task: Task): boolean {
  if (task.status === "selesai" || !task.deadline) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(task.deadline + "T00:00:00") < today;
}

// Mencegah XSS: teks dari user diubah agar aman dimasukkan ke innerHTML
export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
