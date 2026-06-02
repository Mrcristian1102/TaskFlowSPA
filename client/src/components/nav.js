import { logout } from "../services/authService.js";
import { navigateTo } from "../router/index.js";

export function renderNav(session) {
  const user = session;
  return `
    <header class="border-b border-blue-100 bg-white/95 backdrop-blur sticky top-0 z-10 shadow-sm shadow-slate-200">
      <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a data-link href="/home" class="text-xl font-black text-blue-900">TaskFlowSPA</a>
        <nav class="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-600">
          <a data-link href="/home" class="rounded-full px-4 py-2 hover:bg-blue-50 hover:text-blue-700">Inicio</a>
          ${user ? `
            <a data-link href="/dashboard" class="rounded-full px-4 py-2 hover:bg-blue-50 hover:text-blue-700">Dashboard</a>
            <a data-link href="/tasks" class="rounded-full px-4 py-2 hover:bg-blue-50 hover:text-blue-700">Tareas</a>
            <a data-link href="/profile" class="rounded-full px-4 py-2 hover:bg-blue-50 hover:text-blue-700">Perfil</a>
            ${user.role === "ADMIN" ? `<a data-link href="/admin" class="rounded-full px-4 py-2 hover:bg-blue-50 hover:text-blue-700">Admin</a>` : ""}
            <button id="logout-button" class="rounded-full bg-blue-600 px-4 py-2 text-white hover:bg-blue-500">Cerrar sesión</button>
          ` : `
            <a data-link href="/login" class="rounded-full bg-blue-600 px-4 py-2 text-white hover:bg-blue-500">Iniciar sesión</a>
          `}
        </nav>
      </div>
    </header>
  `;
}

export function attachNavActions() {
  const logoutButton = document.querySelector("#logout-button");
  if (!logoutButton) return;
  logoutButton.addEventListener("click", () => {
    logout();
    navigateTo("/login");
  });
}
