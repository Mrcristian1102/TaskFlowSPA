import { getTasks, toggleTaskCompletion, deleteTask } from "../services/taskService.js";

export function tasksPage() {
  return `
    <div class="min-h-screen bg-sky-50 text-slate-800">
      <main class="mx-auto max-w-6xl px-6 py-10">
        <section class="flex flex-col gap-4 rounded-[2rem] bg-blue-600 px-8 py-10 text-white md:flex-row md:items-end md:justify-between">
          <div>
            <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-100">CRUD de tareas</p>
            <h1 class="mt-3 text-4xl font-black tracking-tight">Mis tareas</h1>
            <p class="mt-4 max-w-2xl text-blue-50">Vista principal para listar, editar y eliminar las tareas del usuario autenticado.</p>
          </div>
          <a data-link href="/tasks/form" class="inline-flex items-center justify-center rounded-2xl bg-white px-5 py-3 text-sm font-bold text-blue-700 hover:bg-blue-50">
            Crear tarea
          </a>
        </section>

        <section id="tasks-list" class="mt-8 grid gap-4"></section>
      </main>
    </div>
  `;
}

export async function tasksInit(session) {
  const tasksList = document.querySelector("#tasks-list");
  if (!tasksList) return;

  tasksList.innerHTML = `<p class="text-slate-500">Cargando tareas...</p>`;

  const tasks = await getTasks(session);
  if (!tasks || tasks.length === 0) {
    tasksList.innerHTML = `<p class="rounded-3xl border border-blue-100 bg-white p-6 text-slate-600 shadow-lg shadow-blue-50">No hay tareas registradas para este usuario.</p>`;
    return;
  }

  tasksList.innerHTML = tasks
    .map((task) => `
      <article class="rounded-3xl border border-blue-100 bg-white p-6 shadow-lg shadow-blue-50">
        <div class="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <p class="text-xs font-bold uppercase tracking-[0.25em] text-blue-600">${task.completed ? "Completada" : "Pendiente"}</p>
            <h2 class="mt-2 text-2xl font-bold text-slate-900">${task.title}</h2>
            <p class="mt-3 max-w-2xl text-slate-600">${task.description || ""}</p>
          </div>
          <div class="flex gap-3">
            <a data-link href="/tasks/form?id=${task.id}" class="rounded-full border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50">Editar</a>
            <button data-delete-id="${task.id}" class="task-delete rounded-full border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50">Eliminar</button>
          </div>
        </div>
      </article>
    `)
    .join("");

  tasksList.querySelectorAll(".task-delete").forEach((button) => {
    button.addEventListener("click", async () => {
      const taskId = button.getAttribute("data-delete-id");
      if (confirm("¿Estás seguro de que quieres eliminar esta tarea?")) {
        await deleteTask(taskId);
        await tasksInit(session);
      }
    });
  });
}
