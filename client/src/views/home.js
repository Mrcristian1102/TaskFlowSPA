import { getSession } from "../services/authService.js";

export function homePage() {
  const session = getSession();
  return `
    <main class="mx-auto max-w-5xl px-6 py-14">
      <section class="rounded-[2rem] bg-white/90 p-8 shadow-xl shadow-slate-200 backdrop-blur sm:p-10">
        <p class="text-sm font-semibold uppercase tracking-[0.4em] text-blue-600">TaskFlowSPA</p>
        <h1 class="mt-6 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">Gestión de tareas moderna en Vanilla JS</h1>
        <p class="mt-4 max-w-2xl text-slate-600">Una SPA educativa con autenticación, roles, rutas privadas y un backend falso usando json-server.</p>
        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
          ${session ? `<a data-link href="/dashboard" class="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-200 hover:bg-blue-500">Ir al dashboard</a>` : `<a data-link href="/login" class="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-200 hover:bg-blue-500">Iniciar sesión</a>`}
          <a data-link href="/tasks" class="inline-flex items-center justify-center rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">Ver tareas</a>
        </div>
      </section>
    </main>
  `;
}

export function homeInit() {
  return null;
}
