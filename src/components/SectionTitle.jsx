export default function SectionTitle({
  eyebrow,
  title,
  description,
  center = true,
  theme = "light",
}) {
  const isDark = theme === "dark";

  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-2xl`}>
      {eyebrow && (
        <p
          className={`mb-3 text-xs font-extrabold uppercase tracking-[0.2em] ${isDark ? "text-brand-gold" : "text-brand-gold"
            }`}
        >
          {eyebrow}
        </p>
      )}

      <h2
        className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${isDark ? "text-white" : "text-brand-navy"
          }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base leading-7 ${isDark ? "text-slate-300" : "text-slate-500"
            }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}