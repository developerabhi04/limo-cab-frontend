/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#f47b20",
          dark: "#111827",
          navy: "#0b1220",
          cream: "#fff8f1",
        },
      },
      boxShadow: {
        soft: "0 15px 45px rgba(15, 23, 42, 0.10)",
      },
      backgroundImage: {
        "hero-pattern":
          "linear-gradient(90deg, rgba(5,10,20,.88), rgba(5,10,20,.55)), url('https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=2200&q=85')",
      },
    },
  },
  plugins: [],
};
