export function dashboardPage(session) {
  return `
    <div class="min-h-screen bg-sky-50 text-slate-800">
      <main class="mx-auto max-w-6xl px-6 py-10">
        <section class="rounded-[2rem] bg-blue-600 px-8 py-10 text-white shadow-xl shadow-blue-100">
          <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-100">Dashboard principal</p>
          <h1 class="mt-3 text-4xl font-black tracking-tight">Bienvenid${session?.name?.endsWith('a') ? 'a' : 'o'}, ${session?.name?.split(" ")[0] || "Usuario"}.</h1>
          <p class="mt-4 max-w-2xl text-blue-50">Resumen general del trabajo del usuario, accesos rapidos y estado actual de productividad.</p>
        </section>

        <section class="mt-8 grid gap-4 md:grid-cols-3">
          <article class="rounded-3xl border border-blue-100 bg-white p-6 shadow-lg shadow-blue-50">
            <p class="text-sm text-slate-500">Tareas activas</p>
            <p id="stat-active" class="mt-3 text-4xl font-black text-blue-700">—</p>
          </article>
          <article class="rounded-3xl border border-blue-100 bg-white p-6 shadow-lg shadow-blue-50">
            <p class="text-sm text-slate-500">Completadas</p>
            <p id="stat-completed" class="mt-3 text-4xl font-black text-blue-700">—</p>
          </article>
          <article class="rounded-3xl border border-blue-100 bg-white p-6 shadow-lg shadow-blue-50">
            <p class="text-sm text-slate-500">Pendientes hoy</p>
            <p id="stat-pending" class="mt-3 text-4xl font-black text-blue-700">—</p>
          </article>
        </section>

        <section class="mt-8">
          <article class="rounded-3xl border border-blue-100 bg-white p-6 shadow-lg shadow-blue-50">
            <div class="flex items-center justify-between">
              <h2 class="text-xl font-bold text-slate-900">Accesos rapidos</h2>
              <a data-link href="/tasks" class="text-sm font-semibold text-blue-700 hover:text-blue-600">Ver tareas</a>
            </div>
            <div class="mt-6 grid gap-4 sm:grid-cols-2">
              <a data-link href="/tasks" class="rounded-3xl bg-blue-50 p-5 hover:bg-blue-100">
                <p class="text-sm font-semibold text-blue-600">Crear</p>
                <h3 class="mt-2 text-lg font-bold text-slate-900">Nueva tarea</h3>
              </a>
              <a data-link href="/profile" class="rounded-3xl bg-blue-50 p-5 hover:bg-blue-100">
                <p class="text-sm font-semibold text-blue-600">Cuenta</p>
                <h3 class="mt-2 text-lg font-bold text-slate-900">Editar perfil</h3>
              </a>
            </div>
          </article>
        </section>
      </main>
    </div>
  `;
}

export async function dashboardInit(session) {
  const { getTasks } = await import("../services/taskService.js");
  const tasks = await getTasks(session);

  const active = tasks.filter((t) => !t.completed).length;
  const completed = tasks.filter((t) => t.completed).length;
  const today = new Date().toISOString().slice(0, 10);
  const pending = tasks.filter((t) => !t.completed && t.createdAt?.startsWith(today)).length;

  const el = (id) => document.querySelector(id);
  if (el("#stat-active")) el("#stat-active").textContent = active;
  if (el("#stat-completed")) el("#stat-completed").textContent = completed;
  if (el("#stat-pending")) el("#stat-pending").textContent = pending;
}
