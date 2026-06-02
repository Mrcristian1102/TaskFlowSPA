export function notFoundPage() {
  return `
    <main class="mx-auto max-w-4xl px-6 py-20">
      <section class="rounded-[2rem] bg-white p-8 shadow-xl shadow-slate-200 backdrop-blur text-center">
        <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">404</p>
        <h1 class="mt-4 text-4xl font-black text-slate-900">Página no encontrada</h1>
        <p class="mt-4 text-slate-600">No existe la ruta que solicitaste. Usa el menú para volver al inicio.</p>
        <a data-link href="/home" class="mt-8 inline-flex rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500">Volver al inicio</a>
      </section>
    </main>
  `;
}
