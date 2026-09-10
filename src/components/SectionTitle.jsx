export default function SectionTitle({
  eyebrow,
  title,
  description,
  center = true,
}) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-2xl`}>
      {eyebrow && (
        <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange">
          {eyebrow}
        </p>
      )}

      <h2 className="text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-7 text-slate-500">{description}</p>
      )}
    </div>
  );
}
