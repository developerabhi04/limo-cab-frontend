import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Button from "./Button";

const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Our Fleet", to: "/fleet" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${scrolled
        ? "border-b border-brand-gold/10 bg-white/95 shadow-sm backdrop-blur-xl"
        : "border-b border-transparent bg-white/80 backdrop-blur-md"
        }`}
    >
      <div className="bg-brand-navy text-white">
        <div className="container-page flex min-h-9 items-center justify-between text-xs">
          <p className="hidden animate-fade-in font-medium tracking-wide text-slate-300 sm:block">
            Premium rides. Professional drivers. Reliable journeys.
          </p>

          <motion.a
            whileHover={{ scale: 1.05 }}
            href="tel:+918383898994"
            className="ml-auto flex items-center gap-2 font-semibold text-brand-gold transition hover:text-brand-gold-light"
          >
            <Phone size={14} />
            +91 8383 8989 94
          </motion.a>
        </div>
      </div>

      <div className="container-page flex h-[76px] items-center justify-between">
        <Link
          to="/"
          className="group flex items-center gap-3"
          onClick={closeMenu}
        >
          <motion.span
            whileHover={{ scale: 1.08, rotate: -4 }}
            transition={{ type: "spring", stiffness: 300, damping: 14 }}
            className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy text-lg font-extrabold text-brand-gold shadow-md"
          >
            <span className="relative z-10">LC</span>
            <span className="absolute inset-0 rounded-xl bg-gold-gradient opacity-0 transition-opacity duration-300 group-hover:opacity-15" />
            <span className="absolute inset-0 rounded-xl border border-brand-gold/40" />
          </motion.span>

          <span className="leading-none">
            <span className="block text-xl font-extrabold tracking-tight text-brand-navy">
              LIMO<span className="text-brand-gold">CAB</span>
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              Way of reliable
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `group relative py-2 text-sm font-semibold transition ${isActive
                  ? "text-brand-navy"
                  : "text-slate-500 hover:text-brand-navy"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-gold-gradient transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button to="/booking">Book a Cab</Button>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-brand-navy transition hover:bg-brand-gold/10 lg:hidden"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={{ rotate: open ? 90 : 0 }}
            transition={{ duration: 0.3 }}
            className="inline-block"
          >
            {open ? <X /> : <Menu />}
          </motion.span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden border-t border-slate-100 bg-white lg:hidden"
          >
            <div className="container-page flex flex-col gap-2 py-4">
              {links.map((link, index) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                >
                  <NavLink
                    to={link.to}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-3 text-sm font-bold transition-all duration-300 ${isActive
                        ? "bg-brand-gold/10 text-brand-navy"
                        : "text-slate-700 hover:bg-slate-50 hover:pl-5"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}

              <Button to="/booking" onClick={closeMenu} className="mt-2 justify-center">
                Book a Cab
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}