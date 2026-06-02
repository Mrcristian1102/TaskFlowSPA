import { login, setSession, getSession } from "../services/authService.js";
import { navigateTo } from "../router/index.js";

export function loginPage() {
  const session = getSession();
  if (session) {
    navigateTo("/dashboard");
    return "";
  }

  return `
    <main class="mx-auto max-w-3xl px-6 py-14">
      <section class="rounded-[2rem] bg-white p-8 shadow-xl shadow-slate-200 backdrop-blur">
        <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Iniciar sesión</p>
        <h1 class="mt-4 text-3xl font-black text-slate-900">Accede a tu cuenta</h1>
        <form id="login-form" class="mt-8 space-y-5">
          <div>
            <label class="block text-sm font-semibold text-slate-700">Email</label>
            <input id="email" type="email" required class="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100" />
          </div>
          <div>
            <label class="block text-sm font-semibold text-slate-700">Contraseña</label>
            <input id="password" type="password" required class="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100" />
          </div>
          <div class="flex items-center justify-between gap-4">
            <button type="submit" class="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500">Entrar</button>
            <span id="login-error" class="text-sm font-semibold text-rose-600"></span>
          </div>
        </form>
      </section>
    </main>
  `;
}

export function loginInit() {
  const form = document.querySelector("#login-form");
  const error = document.querySelector("#login-error");
  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value.trim();
    const user = await login(email, password);

    if (!user) {
      if (error) {
        error.textContent = "Usuario o contraseña incorrectos.";
      }
      return;
    }

    setSession(user);
    navigateTo("/dashboard");
  });
}
