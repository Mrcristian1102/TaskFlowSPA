import { logout } from "../services/authService.js";
import { navigateTo } from "../router/index.js";

function isActive(path) {
  return window.location.pathname === path;
}

function navLink(href, label) {
  const active = isActive(href);
  const base = "rounded-full px-4 py-2 text-sm font-semibold transition-colors";
  const activeClass = "bg-blue-600 text-white";
  const inactiveClass = "text-slate-600 hover:bg-blue-50 hover:text-blue-700";
  return `<a data-link href="${href}" class="${base} ${active ? activeClass : inactiveClass}">${label}</a>`;
}

export function renderNav(session) {
  const user = session;
  return `
    <header class="border-b border-blue-100 bg-white/90 backdrop-blur sticky top-0 z-10">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a data-link href="/home" class="text-xl font-black tracking-tight text-blue-900">TaskFlowSPA</a>
        <nav class="hidden items-center gap-3 md:flex">
          ${user ? `
            ${navLink("/dashboard", "Dashboard")}
            ${navLink("/tasks", "Tareas")}
            ${navLink("/profile", "Perfil")}
            ${user.role === "ADMIN" ? navLink("/admin", "Admin") : ""}
            <button id="logout-button" class="rounded-full px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50">Logout</button>
          ` : `
            ${navLink("/home", "Home")}
            ${navLink("/login", "Login")}
            <a data-link href="/register" class="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500">Registrarse</a>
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
