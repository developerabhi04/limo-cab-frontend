import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-slate-300">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={staggerContainer}
        className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4"
      >
        <motion.div variants={fadeUp}>
          <Link to="/" className="mb-5 inline-flex items-center gap-3">
            <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-sm font-extrabold text-brand-gold">
              LC
              <span className="absolute inset-0 rounded-xl border border-brand-gold/30" />
            </span>
            <span className="text-xl font-extrabold text-white">
              LIMO<span className="text-brand-gold">CAB</span>
            </span>
          </Link>

          <p className="max-w-xs text-sm leading-7 text-slate-400">
            Comfortable, safe and dependable cab services for airport transfers,
            corporate travel, local rides and outstation journeys.
          </p>

          <div className="mt-6 h-px w-16 bg-gold-gradient" />
        </motion.div>

        <motion.div variants={fadeUp}>
          <h3 className="mb-5 text-sm font-extrabold uppercase tracking-wider text-white">
            Quick Links
          </h3>
          <div className="flex flex-col gap-3 text-sm">
            <Link to="/about" className="w-fit transition hover:translate-x-1 hover:text-brand-gold">
              About Us
            </Link>
            <Link
              to="/services"
              className="w-fit transition hover:translate-x-1 hover:text-brand-gold"
            >
              Our Services
            </Link>
            <Link to="/fleet" className="w-fit transition hover:translate-x-1 hover:text-brand-gold">
              Explore Fleet
            </Link>
            <Link
              to="/booking"
              className="w-fit transition hover:translate-x-1 hover:text-brand-gold"
            >
              Book a Cab
            </Link>
          </div>
        </motion.div>

        <motion.div variants={fadeUp}>
          <h3 className="mb-5 text-sm font-extrabold uppercase tracking-wider text-white">
            Our Services
          </h3>
          <div className="flex flex-col gap-3 text-sm text-slate-400">
            <span>Airport Transfers</span>
            <span>Corporate Cabs</span>
            <span>Outstation Trips</span>
            <span>Monthly Rentals</span>
          </div>
        </motion.div>

        <motion.div variants={fadeUp}>
          <h3 className="mb-5 text-sm font-extrabold uppercase tracking-wider text-white">
            Get in Touch
          </h3>
          <div className="flex flex-col gap-4 text-sm">
            <a
              href="tel:+918383898994"
              className="group flex items-start gap-3 transition hover:text-brand-gold"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-brand-gold transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <Phone size={15} />
              </span>
              <span className="pt-1.5">+91 8383 8989 94</span>
            </a>

            <a
              href="mailto:info@limocabservices.com"
              className="group flex items-start gap-3 transition hover:text-brand-gold"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-brand-gold transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <Mail size={15} />
              </span>
              <span className="pt-1.5">info@limocabservices.com</span>
            </a>

            <span className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-brand-gold">
                <MapPin size={15} />
              </span>
              <span className="pt-1.5">Gurugram, Haryana, India</span>
            </span>
          </div>
        </motion.div>
      </motion.div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col justify-between gap-3 py-5 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 Arani Software Solutions. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/contact" className="transition hover:text-brand-gold">
              Privacy Policy
            </Link>
            <Link to="/contact" className="transition hover:text-brand-gold">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}