import { logout } from "../services/authService.js";
import { navigateTo } from "../router/index.js";

export function profilePage(session) {
  return `
    <div class="min-h-screen bg-sky-50 text-slate-800">
      <main class="mx-auto max-w-5xl px-6 py-10">
        <section class="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <aside class="rounded-[2rem] bg-blue-600 p-8 text-white shadow-xl shadow-blue-100">
            <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-100">Cuenta</p>
            <h1 class="mt-3 text-4xl font-black tracking-tight">Mi perfil</h1>
            <p class="mt-4 text-blue-50">El usuario puede actualizar sus datos personales y gestionar su propia cuenta dentro del sistema.</p>
          </aside>

          <section class="rounded-[2rem] border border-blue-100 bg-white p-8 shadow-xl shadow-blue-50">
            <form id="profile-form" class="grid gap-5">
              <div>
                <label class="mb-2 block text-sm font-medium text-slate-700" for="profile-name">Nombre</label>
                <input id="profile-name" type="text" value="${session?.name || ""}"
                  class="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-slate-900 focus:border-blue-400 focus:outline-none" />
              </div>
              <div>
                <label class="mb-2 block text-sm font-medium text-slate-700" for="profile-email">Correo</label>
                <input id="profile-email" type="email" value="${session?.email || ""}"
                  class="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-slate-900 focus:border-blue-400 focus:outline-none" />
              </div>
              <div>
                <label class="mb-2 block text-sm font-medium text-slate-700" for="profile-password">Nueva contraseña</label>
                <input id="profile-password" type="password" placeholder="Actualiza tu contraseña"
                  class="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:outline-none" />
              </div>
              <span id="profile-msg" class="text-sm font-semibold text-rose-600"></span>
              <div class="flex flex-col gap-3 pt-2 sm:flex-row">
                <button type="submit"
                  class="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-500">
                  Guardar cambios
                </button>
                <button type="button" id="delete-account-btn"
                  class="inline-flex items-center justify-center rounded-2xl border border-blue-200 bg-white px-5 py-3 text-sm font-bold text-blue-700 hover:bg-blue-50">
                  Eliminar mi cuenta
                </button>
              </div>
            </form>
          </section>
        </section>
      </main>
    </div>
  `;
}

export function profileInit() {
  const logoutButton = document.querySelector("#logout-button");
  if (logoutButton) {
    logoutButton.addEventListener("click", () => {
      logout();
      navigateTo("/login");
    });
  }
}
