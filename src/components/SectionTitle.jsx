import { motion } from "framer-motion";

export default function SectionTitle({
  eyebrow,
  title,
  description,
  center = true,
  theme = "light",
}) {
  const isDark = theme === "dark";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`${center ? "mx-auto text-center" : ""} max-w-2xl`}
    >
      {eyebrow && (
        <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-gold">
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
    </motion.div>
  );
}