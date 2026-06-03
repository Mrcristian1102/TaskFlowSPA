import { registerUser, setSession } from "../services/authService.js";
import { navigateTo } from "../router/index.js";
export function registerPage() {
  return `
    <main class="grid min-h-screen lg:grid-cols-[0.95fr_1fr]">
      <section class="hidden bg-blue-600 p-10 text-white lg:flex lg:flex-col lg:justify-center">
        <div class="mx-auto max-w-lg">
          <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-100">Unete a nosotros</p>
          <h2 class="mt-4 text-5xl font-black tracking-tight">Comienza a organizar tu trabajo hoy.</h2>
          <p class="mt-6 text-lg leading-8 text-blue-50">Crea tu cuenta en TaskFlowSPA y accede inmediatamente a tu propio dashboard y sistema de gestion de tareas.</p>
        </div>
      </section>
      <section class="flex items-center justify-center bg-gradient-to-b from-sky-50 via-white to-blue-100 px-6 py-10">
        <div class="w-full max-w-xl rounded-[2rem] border border-blue-100 bg-white p-8 shadow-xl shadow-blue-100/70">
          <div class="flex items-center justify-between">
            <a data-link href="/home" class="text-xl font-black tracking-tight text-blue-900">TaskFlowSPA</a>
            <a data-link href="/login" class="rounded-full border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50">Iniciar sesion</a>
          </div>
          <div class="mt-8">
            <h1 class="text-4xl font-black tracking-tight text-slate-900">Crear cuenta</h1>
          </div>
          <form id="register-form" class="mt-8 grid gap-5">
            <div>
              <label class="mb-2 block text-sm font-medium text-slate-700">Nombre completo</label>
              <input id="reg-name" type="text" required placeholder="Ej. Juan Perez" class="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-slate-900 outline-none focus:border-blue-400" />
            </div>
            <div>
              <label class="mb-2 block text-sm font-medium text-slate-700">Correo electronico</label>
              <input id="reg-email" type="email" required placeholder="usuario@taskflow.com" class="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-slate-900 outline-none focus:border-blue-400" />
            </div>
            <div>
              <label class="mb-2 block text-sm font-medium text-slate-700">Contraseña</label>
              <input id="reg-password" type="password" required placeholder="Crea una contraseña segura" class="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-slate-900 outline-none focus:border-blue-400" />
            </div>
            <div class="flex flex-col gap-3">
              <button type="submit" class="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-500">
                Registrarse y entrar
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  `;
}
export function registerInit() {
  const form = document.querySelector("#register-form");
  if (!form) return;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const name = document.querySelector("#reg-name").value;
    const email = document.querySelector("#reg-email").value;
    const password = document.querySelector("#reg-password").value;
    try {
      const user = await registerUser(name, email, password);
      setSession(user);
      navigateTo("/dashboard");
    } catch (error) {
      alert("Error al registrar el usuario. Intenta de nuevo.");
    }
  });
}