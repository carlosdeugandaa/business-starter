// app/page.tsx
// ─────────────────────────────────────────────────────────────
// Temporary placeholder page after template cleanup.
// The real Landing page (Phase 1) will replace this file.
// Purpose now: verify Tailwind, theme variables, and Inter font
// are working with zero legacy demo code.
// ─────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <main className="min-h-screen bg-bg text-text">
      {/* Simple card using design tokens to confirm CSS variables work */}
      <section className="mx-auto flex max-w-xl flex-col items-center px-6 py-16 text-center">
        <div className="w-full rounded-2xl bg-surface p-6 shadow-card">
          <h1 className="text-2xl font-bold text-navy">
            Business Starter — cleanup complete
          </h1>
          <p className="mt-3 text-sm text-text/80">
            Developer Edition template. Next up: config files, README, and the
            real Landing page.
          </p>

          {/* Primary button token check */}
          <button
            type="button"
            className="mt-6 rounded-full bg-primary px-6 py-3 text-sm font-bold text-white"
          >
            Primary Button
          </button>

          {/* Gold button token check */}
          <button
            type="button"
            className="mt-3 rounded-full bg-gold px-6 py-3 text-sm font-bold text-black"
          >
            Gold Button
          </button>
        </div>
      </section>
    </main>
  );
}
