import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";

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

          <a
            href="tel:+918383898994"
            className="ml-auto flex items-center gap-2 font-semibold text-brand-gold transition hover:text-brand-gold-light"
          >
            <Phone size={14} />
            +91 8383 8989 94
          </a>
        </div>
      </div>

      <div className="container-page flex h-[76px] items-center justify-between">
        <Link
          to="/"
          className="group flex items-center gap-3"
          onClick={closeMenu}
        >
          <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy text-lg font-extrabold text-brand-gold shadow-md transition-transform duration-300 group-hover:scale-105">
            <span className="relative z-10">LC</span>
            <span className="absolute inset-0 rounded-xl bg-gold-gradient opacity-0 transition-opacity duration-300 group-hover:opacity-15" />
            <span className="absolute inset-0 rounded-xl border border-brand-gold/40" />
          </span>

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
          <Link to="/booking" className="btn-primary">
            <span className="relative z-10">Book a Cab</span>
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-brand-navy transition hover:bg-brand-gold/10 lg:hidden"
          aria-label="Toggle menu"
        >
          <span
            className={`inline-block transition-transform duration-300 ${open ? "rotate-90" : ""
              }`}
          >
            {open ? <X /> : <Menu />}
          </span>
        </button>
      </div>

      <div
        className={`overflow-hidden border-t border-slate-100 bg-white transition-all duration-300 lg:hidden ${open ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <div className="container-page flex flex-col gap-2 py-4">
          {links.map((link, index) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={closeMenu}
              style={{ transitionDelay: `${index * 40}ms` }}
              className={({ isActive }) =>
                `rounded-lg px-3 py-3 text-sm font-bold transition-all duration-300 ${isActive
                  ? "bg-brand-gold/10 text-brand-navy"
                  : "text-slate-700 hover:bg-slate-50 hover:pl-5"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          <Link
            to="/booking"
            onClick={closeMenu}
            className="btn-primary mt-2 justify-center"
          >
            Book a Cab
          </Link>
        </div>
      </div>
    </header>
  );
}