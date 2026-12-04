import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { services } from "../data/services";
import { BUSINESS } from "../data/business";


const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};


const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};


// "+91-83838-98994" -> tel link "+918383898994", display "+91 83838 98994"
const toTel = (phone) => phone.replace(/[^\d+]/g, "");
const toDisplay = (phone) => phone.replace(/^\+91-?/, "+91 ").replace(/-/g, " ");


const addressLine = [
  BUSINESS.streetAddress,
  BUSINESS.locality,
  `${BUSINESS.region} ${BUSINESS.postalCode}`.trim(),
]
  .filter(Boolean)
  .join(", ");


export default function Footer() {
  const phones = [BUSINESS.phonePrimary, BUSINESS.phoneSecondary];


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
            <motion.img
              src="/footer.png"
              alt="Limo Cab Service logo"
              whileHover={{ scale: 1.06 }}
              transition={{ type: "spring", stiffness: 300, damping: 14 }}
              className="h-16 w-15 rounded-xl object-contain"
            />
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
            <Link to="/services" className="w-fit transition hover:translate-x-1 hover:text-brand-gold">
              Our Services
            </Link>
            <Link to="/fleet" className="w-fit transition hover:translate-x-1 hover:text-brand-gold">
              Explore Fleet
            </Link>
            <Link to="/booking" className="w-fit transition hover:translate-x-1 hover:text-brand-gold">
              Book a Cab
            </Link>
          </div>
        </motion.div>


        <motion.div variants={fadeUp}>
          <h3 className="mb-5 text-sm font-extrabold uppercase tracking-wider text-white">
            Our Services
          </h3>


          <div className="flex flex-col gap-3 text-sm text-slate-400">
            {services.map((service) => (
              <Link
                key={service.id}
                to={`/services/${service.id}`}
                className="w-fit transition hover:translate-x-1 hover:text-brand-gold"
              >
                {service.title}
              </Link>
            ))}
          </div>
        </motion.div>


        <motion.div variants={fadeUp}>
          <h3 className="mb-5 text-sm font-extrabold uppercase tracking-wider text-white">
            Get in Touch
          </h3>
          <div className="flex flex-col gap-4 text-sm">
            {phones.map((phone) => (
              <a
                key={phone}
                href={`tel:${toTel(phone)}`}
                className="group flex items-start gap-3 transition hover:text-brand-gold"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-brand-gold transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <Phone size={15} />
                </span>
                <span className="pt-1.5">{toDisplay(phone)}</span>
              </a>
            ))}


            <a
              href={`mailto:${BUSINESS.email}`}
              className="group flex items-start gap-3 transition hover:text-brand-gold"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-brand-gold transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <Mail size={15} />
              </span>
              <span className="pt-1.5">{BUSINESS.email}</span>
            </a>


            <span className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-brand-gold">
                <MapPin size={15} />
              </span>
              <span className="pt-1.5">{addressLine}</span>
            </span>
          </div>
        </motion.div>
      </motion.div>


      <div className="border-t border-white/10">
        <div className="container-page flex flex-col justify-between gap-3 py-5 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}.
            All rights reserved.
          </p>


          <a
            href="https://www.arani-soft.solutions"
            target="_blank"
            rel="nofollow noopener noreferrer"
          >
            Website developed by Arani Software Solutions
          </a>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/privacy-policy"
              className="transition hover:text-brand-gold"
            >
              Privacy Policy
            </Link>


            <Link
              to="/contact"
              className="transition hover:text-brand-gold"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}