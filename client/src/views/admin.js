import { getUsers } from "../services/userService.js";

export function adminPage() {
  return `
    <main class="mx-auto max-w-6xl px-6 py-14">
      <section class="rounded-[2rem] bg-white p-8 shadow-xl shadow-slate-200 backdrop-blur">
        <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Administración</p>
        <h1 class="mt-4 text-3xl font-black text-slate-900">Panel administrativo</h1>
        <p class="mt-4 text-slate-600">Gestiona usuarios, revisa roles y administra el sistema desde aquí.</p>
        <div id="admin-users" class="mt-8 grid gap-4"></div>
      </section>
    </main>
  `;
}

export async function adminInit() {
  const container = document.querySelector("#admin-users");
  if (!container) return;

  container.innerHTML = `<p class="text-slate-500">Cargando usuarios...</p>`;
  const users = await getUsers();

  if (!users || users.length === 0) {
    container.innerHTML = `<p class="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-slate-600">No se encontraron usuarios.</p>`;
    return;
  }

  container.innerHTML = users
    .map(
      (user) => `
        <article class="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
          <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p class="text-lg font-bold text-slate-900">${user.name}</p>
              <p class="text-slate-600">${user.email}</p>
            </div>
            <span class="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">${user.role}</span>
          </div>
        </article>
      `
    )
    .join("");
}
