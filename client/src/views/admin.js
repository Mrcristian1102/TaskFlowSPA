import { getUsers, updateUser } from "../services/userService.js";

export function adminPage() {
  return `
    <div class="min-h-screen bg-sky-50 text-slate-800">
      <main class="mx-auto max-w-7xl px-6 py-10">
        <section class="rounded-[2rem] bg-blue-600 px-8 py-10 text-white shadow-xl shadow-blue-100">
          <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-100">Rol administrador</p>
          <h1 class="mt-3 text-4xl font-black tracking-tight">Panel administrativo</h1>
          <p class="mt-4 max-w-2xl text-blue-50">Vista reservada para gestionar usuarios, roles, permisos y monitoreo general del sistema.</p>
        </section>

        <section class="mt-8 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <article class="rounded-3xl border border-blue-100 bg-white p-6 shadow-lg shadow-blue-50">
            <h2 class="text-xl font-bold text-slate-900">Acciones rapidas</h2>
            <div class="mt-5 grid gap-4">
              <a data-link href="/admin" class="rounded-2xl bg-blue-50 px-5 py-4 text-sm font-semibold text-blue-700 hover:bg-blue-100">Gestionar usuarios</a>
              <a data-link href="/tasks" class="rounded-2xl bg-blue-50 px-5 py-4 text-sm font-semibold text-blue-700 hover:bg-blue-100">Ver todas las tareas</a>
              <a data-link href="/dashboard" class="rounded-2xl bg-blue-50 px-5 py-4 text-sm font-semibold text-blue-700 hover:bg-blue-100">Volver al dashboard</a>
            </div>
          </article>

          <article class="rounded-3xl border border-blue-100 bg-white p-6 shadow-lg shadow-blue-50">
            <div class="flex items-center justify-between">
              <h2 class="text-xl font-bold text-slate-900">Usuarios</h2>
            </div>
            <div id="admin-users" class="mt-5 space-y-4">
              <p class="text-slate-500">Cargando usuarios...</p>
            </div>
          </article>
        </section>
      </main>
    </div>
  `;
}

export async function adminInit() {
  const container = document.querySelector("#admin-users");
  if (!container) return;

  const users = await getUsers();

  if (!users || users.length === 0) {
    container.innerHTML = `<p class="rounded-2xl bg-blue-50 p-4 text-slate-600">No se encontraron usuarios.</p>`;
    return;
  }

  container.innerHTML = users
    .map(
      (user) => `
        <div class="rounded-2xl bg-blue-50 p-4">
          <div class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p class="font-bold text-slate-900">${user.name}</p>
              <p class="text-sm text-slate-500">${user.email}</p>
            </div>
            <div class="flex gap-2">
              <span class="rounded-full bg-white px-3 py-1 text-xs font-bold text-blue-700">${user.role}</span>
              <button data-user-id="${user.id}" data-current-role="${user.role}" class="edit-role-btn rounded-full border border-blue-200 px-3 py-1 text-xs font-semibold text-blue-700 hover:bg-white">Editar rol</button>
            </div>
          </div>
        </div>
      `
    )
    .join("");

  const editButtons = container.querySelectorAll(".edit-role-btn");
  editButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const userId = btn.getAttribute("data-user-id");
      const currentRole = btn.getAttribute("data-current-role");
      const newRole = currentRole === "ADMIN" ? "USER" : "ADMIN";
      
      if (confirm(`¿Estás seguro de que quieres cambiar el rol a ${newRole}?`)) {
        await updateUser(userId, { role: newRole });
        await adminInit(); // Reload users
      }
    });
  });
}
