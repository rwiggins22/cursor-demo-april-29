export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 p-6 text-slate-900">
      <section className="mx-auto mt-12 max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight">My Prototypes</h1>
        <p className="mt-2 text-sm text-slate-600">
          Quick experiments and early ideas.
        </p>

        <a
          href="https://example.com"
          className="mt-6 block rounded-lg border border-slate-200 px-4 py-3 font-medium text-blue-700 transition hover:border-blue-300 hover:bg-blue-50"
          target="_blank"
          rel="noopener noreferrer"
        >
          My first prototype
        </a>
      </section>
    </main>
  );
}
