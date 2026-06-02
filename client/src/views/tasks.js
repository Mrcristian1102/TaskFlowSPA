import { getTasks, toggleTaskCompletion } from "../services/taskService.js";

export function tasksPage() {
  return `
    <main class="mx-auto max-w-6xl px-6 py-14">
      <section class="rounded-[2rem] bg-white p-8 shadow-xl shadow-slate-200 backdrop-blur">
        <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Tareas</p>
        <h1 class="mt-4 text-3xl font-black text-slate-900">Mis tareas</h1>
        <p class="mt-4 text-slate-600">Aquí puedes revisar las tareas activas y cambiarlas a completadas.</p>
        <div id="tasks-list" class="mt-8 grid gap-4"></div>
      </section>
    </main>
  `;
}

export async function tasksInit(session) {
  const tasksList = document.querySelector("#tasks-list");
  if (!tasksList) return;

  tasksList.innerHTML = `<p class="text-slate-500">Cargando tareas...</p>`;

  const tasks = await getTasks(session);
  if (!tasks || tasks.length === 0) {
    tasksList.innerHTML = `<p class="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-slate-600">No hay tareas registradas para este usuario.</p>`;
    return;
  }

  tasksList.innerHTML = tasks
    .map((task) => {
      return `
        <article class="rounded-3xl border border-slate-200 p-6 shadow-sm ${task.completed ? "bg-emerald-50" : "bg-slate-50"}">
          <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 class="text-xl font-bold text-slate-900">${task.title}</h2>
              <p class="mt-2 text-slate-600">${task.description}</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="rounded-full border px-3 py-1 text-xs font-semibold ${task.completed ? "border-emerald-500 text-emerald-700" : "border-slate-300 text-slate-700"}">${task.completed ? "Completada" : "Pendiente"}</span>
              <button data-task-id="${task.id}" class="task-toggle rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500">Marcar ${task.completed ? "pendiente" : "completada"}</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  tasksList.querySelectorAll(".task-toggle").forEach((button) => {
    button.addEventListener("click", async () => {
      const taskId = button.getAttribute("data-task-id");
      const task = tasks.find((item) => String(item.id) === taskId);
      if (!task) return;
      await toggleTaskCompletion(task);
      await tasksInit(session);
    });
  });
}
