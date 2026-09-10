import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Our Fleet", to: "/fleet" },
  { label: "Track Booking", to: "/track-booking" },
  { label: "Contact Us", to: "/contact-us" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="bg-brand-navy text-white">
        <div className="container-page flex min-h-9 items-center justify-between text-xs">
          <p className="hidden sm:block">
            Premium rides. Professional drivers. Reliable journeys.
          </p>

          <a
            href="tel:+918383898994"
            className="ml-auto flex items-center gap-2 font-semibold text-orange-200"
          >
            <Phone size={14} />
            +91 8383 8989 94
          </a>
        </div>
      </div>

      <div className="container-page flex h-[76px] items-center justify-between">
        <Link to="/" className="flex items-center gap-2" onClick={closeMenu}>
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-orange text-2xl text-white">
            ●
          </span>
          <span className="leading-none">
            <span className="block text-xl font-extrabold tracking-tight text-brand-dark">
              LIMO<span className="text-brand-orange">CAB</span>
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
                `text-sm font-semibold transition ${
                  isActive
                    ? "text-brand-orange"
                    : "text-slate-600 hover:text-brand-orange"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <NavLink
            to="/login"
            className="text-sm font-bold text-slate-700 hover:text-brand-orange"
          >
            Login
          </NavLink>

          <Link to="/booking" className="btn-primary">
            Book a Cab
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-slate-800 lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 lg:hidden">
          <div className="container-page flex flex-col gap-4">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-bold ${
                    isActive
                      ? "bg-orange-50 text-brand-orange"
                      : "text-slate-700"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <NavLink
              to="/login"
              onClick={closeMenu}
              className="rounded-lg px-3 py-2 text-sm font-bold text-slate-700"
            >
              Login
            </NavLink>

            <Link to="/booking" onClick={closeMenu} className="btn-primary">
              Book a Cab
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
