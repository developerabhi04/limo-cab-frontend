export default function PageHeader({ eyebrow, title, description }) {
  return (
    <section className="relative overflow-hidden bg-brand-navy py-16 text-white sm:py-20">
      <div className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-brand-gold/10 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-brand-gold/10 blur-3xl animate-blob-slow" />

      <div className="container-page relative z-10 text-center">
        {eyebrow && (
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-gold/25 bg-white/5 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-brand-gold backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
            {eyebrow}
          </div>
        )}

        <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl">
          {title}
        </h1>

        {description && (
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-300 sm:text-lg">
            {description}
          </p>
        )}

        <div className="mx-auto mt-7 h-px w-20 bg-gold-gradient" />
      </div>
    </section>
  );
}