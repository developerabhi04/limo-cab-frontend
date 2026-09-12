/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#0B1220",
          dark: "#15171C",
          orange: "#C9A24B",
          gold: "#C9A24B",
          "gold-light": "#E4C77E",
          cream: "#F6F3EC",
        },
        slate: {
          50: "#F8F8F7",
          100: "#F1F0EE",
          400: "#9CA3AF",
          500: "#6B7280",
          600: "#4B5563",
          700: "#374151",
        },
      },
      backgroundImage: {
        "hero-pattern": "linear-gradient(180deg, rgba(11,18,32,0.75), rgba(11,18,32,0.92)), url('/hero-car.jpg')",
        "gold-gradient": "linear-gradient(135deg, #C9A24B 0%, #E4C77E 50%, #C9A24B 100%)",
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(11,18,32,0.18)",
        gold: "0 12px 32px -10px rgba(201,162,75,0.45)",
        edge: "0 0 0 1px rgba(201,162,75,0.25)",
        elevated: "0 20px 45px -18px rgba(11,18,32,0.25)",
      },
      animation: {
        blob: "blob 10s infinite",
        "blob-slow": "blob 16s infinite",
        "fade-in": "fadeIn 0.8s ease-out",
        rise: "rise 0.9s ease-out",
        shimmer: "shimmer 2.5s linear infinite",
      },
      keyframes: {
        blob: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(20px,-30px) scale(1.1)" },
          "66%": { transform: "translate(-15px,15px) scale(0.95)" },
        },
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        rise: {
          "0%": { opacity: 0, transform: "translateY(24px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};