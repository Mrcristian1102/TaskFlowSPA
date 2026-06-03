import { createTask, updateTask } from "../services/taskService.js";
import { navigateTo } from "../router/index.js";

// Obtener el ID de la tarea desde la URL si existe (ej. ?id=1)
function getTaskIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id");
}

export function taskFormPage() {
  const taskId = getTaskIdFromUrl();
  const isEditing = !!taskId;

  return `
    <div class="min-h-screen bg-sky-50 text-slate-800">
      <main class="mx-auto max-w-5xl px-6 py-10">
        <section class="rounded-[2rem] border border-blue-100 bg-white p-8 shadow-xl shadow-blue-50">
          <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Formulario</p>
          <h1 class="mt-3 text-4xl font-black tracking-tight text-slate-900">${isEditing ? "Editar tarea" : "Crear tarea"}</h1>
          <p class="mt-4 max-w-2xl text-slate-600">${isEditing ? "Modifica los detalles de tu tarea existente." : "Registra una nueva tarea en tu lista."}</p>

          <form id="task-form" class="mt-8 grid gap-5">
            <div>
              <label class="mb-2 block text-sm font-medium text-slate-700" for="title">Título</label>
              <input id="title" type="text" required placeholder="Ej. Preparar proyecto final" class="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:outline-none" />
            </div>

            <div>
              <label class="mb-2 block text-sm font-medium text-slate-700" for="description">Descripción</label>
              <textarea id="description" rows="5" placeholder="Describe la tarea..." class="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:outline-none"></textarea>
            </div>

            <div class="grid gap-5 md:grid-cols-2">
              <div>
                <label class="mb-2 block text-sm font-medium text-slate-700" for="status">Estado</label>
                <select id="status" class="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-slate-900 focus:border-blue-400 focus:outline-none">
                  <option value="false">Pendiente</option>
                  <option value="true">Completada</option>
                </select>
              </div>
            </div>
            
            <span id="form-error" class="text-sm font-semibold text-rose-600"></span>

            <div class="flex flex-col gap-3 pt-2 sm:flex-row">
              <button type="submit" class="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-500">Guardar tarea</button>
              <a data-link href="/tasks" class="inline-flex items-center justify-center rounded-2xl border border-blue-200 bg-white px-5 py-3 text-sm font-bold text-blue-700 hover:bg-blue-50">Cancelar</a>
            </div>
          </form>
        </section>
      </main>
    </div>
  `;
}

export async function taskFormInit(session) {
  const form = document.querySelector("#task-form");
  const titleInput = document.querySelector("#title");
  const descInput = document.querySelector("#description");
  const statusInput = document.querySelector("#status");
  const errorEl = document.querySelector("#form-error");
  const taskId = getTaskIdFromUrl();

  let existingTask = null;

  // Si estamos editando, cargar los datos actuales
  if (taskId) {
    const { getTasks } = await import("../services/taskService.js");
    const tasks = await getTasks(session);
    existingTask = tasks.find(t => String(t.id) === taskId);
    
    if (existingTask) {
      titleInput.value = existingTask.title;
      descInput.value = existingTask.description || "";
      statusInput.value = String(existingTask.completed);
    }
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const title = titleInput.value.trim();
    const description = descInput.value.trim();
    const completed = statusInput.value === "true";

    if (!title) {
      errorEl.textContent = "El título es obligatorio.";
      return;
    }

    if (existingTask) {
      await updateTask({
        ...existingTask,
        title,
        description,
        completed
      });
    } else {
      await createTask({
        title,
        description,
        completed,
        userId: session.id,
        createdAt: new Date().toISOString()
      });
    }

    navigateTo("/tasks");
  });
}
