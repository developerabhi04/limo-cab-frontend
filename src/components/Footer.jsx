import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-slate-300">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="mb-5 inline-flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-orange text-xl text-white">
              ●
            </span>
            <span className="text-xl font-extrabold text-white">
              LIMO<span className="text-brand-orange">CAB</span>
            </span>
          </Link>

          <p className="max-w-xs text-sm leading-7 text-slate-400">
            Comfortable, safe and dependable cab services for airport transfers,
            corporate travel, local rides and outstation journeys.
          </p>
        </div>

        <div>
          <h3 className="mb-5 font-bold text-white">Quick Links</h3>
          <div className="flex flex-col gap-3 text-sm">
            <Link to="/about" className="hover:text-brand-orange">
              About Us
            </Link>
            <Link to="/services" className="hover:text-brand-orange">
              Our Services
            </Link>
            <Link to="/fleet" className="hover:text-brand-orange">
              Explore Fleet
            </Link>
            <Link to="/booking" className="hover:text-brand-orange">
              Book a Cab
            </Link>
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-bold text-white">Our Services</h3>
          <div className="flex flex-col gap-3 text-sm">
            <span>Airport Transfers</span>
            <span>Corporate Cabs</span>
            <span>Outstation Trips</span>
            <span>Monthly Rentals</span>
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-bold text-white">Get in Touch</h3>
          <div className="flex flex-col gap-4 text-sm">
            <a
              href="tel:+918383898994"
              className="flex items-start gap-3 hover:text-brand-orange"
            >
              <Phone size={18} className="mt-0.5 text-brand-orange" />
              +91 8383 8989 94
            </a>

            <a
              href="mailto:info@limocabservices.com"
              className="flex items-start gap-3 hover:text-brand-orange"
            >
              <Mail size={18} className="mt-0.5 text-brand-orange" />
              info@limocabservices.com
            </a>

            <span className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-brand-orange" />
              Gurugram, Haryana, India
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col justify-between gap-3 py-5 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 Arani Software Solutions. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/contact" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
