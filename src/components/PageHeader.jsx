export default function PageHeader({ eyebrow, title, description }) {
  return (
    <section className="bg-brand-navy py-16 text-white">
      <div className="container-page text-center">
        <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-orange-300">
          {eyebrow}
        </p>

        <h1 className="text-4xl font-extrabold sm:text-5xl">{title}</h1>

        {description && (
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
