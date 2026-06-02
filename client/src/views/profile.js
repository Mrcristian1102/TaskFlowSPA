import { logout } from "../services/authService.js";
import { navigateTo } from "../router/index.js";

export function profilePage(session) {
  return `
    <main class="mx-auto max-w-3xl px-6 py-14">
      <section class="rounded-[2rem] bg-white p-8 shadow-xl shadow-slate-200 backdrop-blur">
        <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Mi perfil</p>
        <h1 class="mt-4 text-3xl font-black text-slate-900">${session?.name || "Usuario"}</h1>
        <div class="mt-6 space-y-4 text-slate-600">
          <p><strong class="text-slate-900">Usuario:</strong> ${session?.username || "-"}</p>
          <p><strong class="text-slate-900">Email:</strong> ${session?.email || "-"}</p>
          <p><strong class="text-slate-900">Rol:</strong> ${session?.role || "-"}</p>
        </div>
        <button id="logout-button" class="mt-8 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500">Cerrar sesión</button>
      </section>
    </main>
  `;
}

export function profileInit() {
  const logoutButton = document.querySelector("#logout-button");
  if (!logoutButton) return;
  logoutButton.addEventListener("click", () => {
    logout();
    navigateTo("/login");
  });
}
