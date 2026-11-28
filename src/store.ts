// ============================================================
// store.ts - Penyimpanan data tugas (state) + persistensi localStorage
// ============================================================
import type { Task, TaskInput } from "./types";
import { loadFromStorage, saveToStorage } from "./utils";

const STORAGE_KEY = "daftar-tugas-kuliah:tasks";

// ARRAY bertipe Task[] — dimuat dari localStorage, kosong jika belum ada
let tasks: Task[] = loadFromStorage<Task[]>(STORAGE_KEY, []);

function persist(): void {
  saveToStorage<Task[]>(STORAGE_KEY, tasks);
}

export function getTasks(): Task[] {
  return [...tasks].sort((a, b) => {
    // belum selesai di atas, lalu urut tenggat terdekat
    if (a.status !== b.status) return a.status === "belum" ? -1 : 1;
    return (a.deadline || "9999").localeCompare(b.deadline || "9999");
  });
}

export function addTask(input: TaskInput): void {
  const task: Task = {
    ...input,
    id: Date.now(),
    status: "belum",
    createdAt: Date.now(),
  };
  tasks = [...tasks, task];
  persist();
}

export function updateTask(id: number, changes: Partial<TaskInput>): void {
  tasks = tasks.map((t) => (t.id === id ? { ...t, ...changes } : t));
  persist();
}

export function toggleStatus(id: number): void {
  tasks = tasks.map((t) =>
    t.id === id ? { ...t, status: t.status === "belum" ? "selesai" : "belum" } : t,
  );
  persist();
}

export function deleteTask(id: number): void {
  tasks = tasks.filter((t) => t.id !== id);
  persist();
}
