export function dashboardPage(session) {
  return `
    <main class="mx-auto max-w-6xl px-6 py-14">
      <section class="rounded-[2rem] bg-white p-8 shadow-xl shadow-slate-200 backdrop-blur">
        <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Dashboard</p>
        <h1 class="mt-4 text-3xl font-black text-slate-900">Bienvenido${session ? `, ${session.name}` : ""}</h1>
        <p class="mt-4 max-w-2xl text-slate-600">Desde aquí puedes revisar tus tareas, actualizar tu perfil y acceder al panel administrativo si eres administrador.</p>
        <div class="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          <article class="rounded-3xl border border-slate-200 p-6">
            <p class="text-sm uppercase tracking-[0.25em] text-slate-500">Rol</p>
            <p class="mt-3 text-3xl font-black text-slate-900">${session?.role || "INVITADO"}</p>
          </article>
          <article class="rounded-3xl border border-slate-200 p-6">
            <p class="text-sm uppercase tracking-[0.25em] text-slate-500">Usuario</p>
            <p class="mt-3 text-3xl font-black text-slate-900">${session?.username || "-"}</p>
          </article>
          <article class="rounded-3xl border border-slate-200 p-6">
            <p class="text-sm uppercase tracking-[0.25em] text-slate-500">Email</p>
            <p class="mt-3 text-3xl font-black text-slate-900">${session?.email || "-"}</p>
          </article>
        </div>
      </section>
    </main>
  `;
}

export function dashboardInit() {
  return null;
}
