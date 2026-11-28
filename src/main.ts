// ============================================================
// main.ts - Logika tampilan (DOM) aplikasi
// ============================================================
import "./style.css";
import { config } from "./config";
import { addTask, deleteTask, getTasks, toggleStatus, updateTask } from "./store";
import { countBy, escapeHtml, filterTasks, formatDate, isOverdue } from "./utils";
import type { Filter, Priority, Task, TaskInput } from "./types";

// Helper generik: mengambil elemen DOM dengan tipe yang tepat.
// <T extends HTMLElement> memastikan hasilnya bertipe T (bukan HTMLElement umum).
function $<T extends HTMLElement>(selector: string): T {
  const el = document.querySelector<T>(selector);
  if (!el) throw new Error(`Elemen tidak ditemukan: ${selector}`);
  return el;
}

const form = $<HTMLFormElement>("#task-form");
const idInput = $<HTMLInputElement>("#task-id");
const titleInput = $<HTMLInputElement>("#title");
const courseInput = $<HTMLInputElement>("#course");
const deadlineInput = $<HTMLInputElement>("#deadline");
const priorityInput = $<HTMLSelectElement>("#priority");
const errorBox = $<HTMLParagraphElement>("#form-error");
const submitBtn = $<HTMLButtonElement>("#submit-btn");
const cancelBtn = $<HTMLButtonElement>("#cancel-btn");
const formTitle = $<HTMLHeadingElement>("#form-title");
const listEl = $<HTMLUListElement>("#task-list");
const statsEl = $<HTMLDivElement>("#stats");

// State tampilan: filter aktif (union type Filter)
let currentFilter: Filter = "semua";

// ---------- Header & footer dari .env ----------
$<HTMLHeadingElement>("#app-name").textContent = config.name;
document.title = config.name;
$<HTMLParagraphElement>("#footer-text").textContent =
  `${config.name} v${config.version} · dibuat oleh ${config.author} · TypeScript + Vite`;

// ---------- Render ----------
function render(): void {
  const all: Task[] = getTasks();
  const visible = filterTasks(all, currentFilter);

  const counts = countBy<Task, "status">(all, "status");
  statsEl.innerHTML = `
    <span class="pill">Total: <b>${all.length}</b></span>
    <span class="pill warn">Belum: <b>${counts["belum"] ?? 0}</b></span>
    <span class="pill ok">Selesai: <b>${counts["selesai"] ?? 0}</b></span>`;

  if (visible.length === 0) {
    listEl.innerHTML = `<li class="empty">Belum ada tugas di kategori ini.</li>`;
    return;
  }

  listEl.innerHTML = visible
    .map((t) => {
      const done: boolean = t.status === "selesai";
      const overdue = isOverdue(t);
      return `
      <li class="task ${done ? "done" : ""}" data-id="${t.id}">
        <label class="check">
          <input type="checkbox" data-action="toggle" ${done ? "checked" : ""} aria-label="Tandai selesai" />
        </label>
        <div class="info">
          <div class="title">${escapeHtml(t.title)}</div>
          <div class="meta">
            ${t.course ? `<span>${escapeHtml(t.course)}</span>` : ""}
            <span class="${overdue ? "late" : ""}">${formatDate(t.deadline)}${overdue ? " (terlambat)" : ""}</span>
            <span class="prio ${t.priority}">${t.priority}</span>
            <span class="status ${t.status}">${done ? "Selesai" : "Belum Selesai"}</span>
          </div>
        </div>
        <div class="buttons">
          <button class="btn small" data-action="edit">Edit</button>
          <button class="btn small danger" data-action="delete">Hapus</button>
        </div>
      </li>`;
    })
    .join("");
}

// ---------- Form ----------
function resetForm(): void {
  form.reset();
  idInput.value = "";
  priorityInput.value = "sedang";
  errorBox.hidden = true;
  formTitle.textContent = "Tambah Tugas";
  submitBtn.textContent = "Tambah Tugas";
  cancelBtn.hidden = true;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  if (!title) {
    errorBox.textContent = "Judul tugas wajib diisi.";
    errorBox.hidden = false;
    titleInput.focus();
    return;
  }

  const data: TaskInput = {
    title,
    course: courseInput.value.trim(),
    deadline: deadlineInput.value,
    priority: priorityInput.value as Priority,
  };

  if (idInput.value) {
    updateTask(Number(idInput.value), data); // mode edit
  } else {
    addTask(data); // mode tambah
  }
  resetForm();
  render();
});

cancelBtn.addEventListener("click", resetForm);

// ---------- Aksi pada daftar (event delegation) ----------
listEl.addEventListener("click", (e) => {
  const target = e.target as HTMLElement;
  const action = target.dataset["action"];
  const li = target.closest<HTMLLIElement>("li.task");
  if (!action || !li) return;
  const id = Number(li.dataset["id"]);

  if (action === "toggle") {
    toggleStatus(id);
    render();
  } else if (action === "delete") {
    if (confirm("Hapus tugas ini?")) {
      deleteTask(id);
      if (idInput.value === String(id)) resetForm();
      render();
    }
  } else if (action === "edit") {
    const task = getTasks().find((t) => t.id === id);
    if (!task) return;
    idInput.value = String(task.id);
    titleInput.value = task.title;
    courseInput.value = task.course;
    deadlineInput.value = task.deadline;
    priorityInput.value = task.priority;
    formTitle.textContent = "Edit Tugas";
    submitBtn.textContent = "Simpan Perubahan";
    cancelBtn.hidden = false;
    form.scrollIntoView({ behavior: "smooth", block: "start" });
    titleInput.focus();
  }
});

// ---------- Filter status ----------
document.querySelectorAll<HTMLButtonElement>(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    currentFilter = chip.dataset["filter"] as Filter;
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    render();
  });
});

render();
