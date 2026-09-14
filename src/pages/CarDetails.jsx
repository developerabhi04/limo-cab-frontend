import {
  ArrowLeft,
  BriefcaseBusiness,
  CheckCircle2,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "../components/Button";
import { cars } from "../data/cars";

export default function CarDetails() {
  const { id } = useParams();
  const car = cars.find((item) => item.id === id);

  if (!car) {
    return (
      <div className="container-page py-24 text-center">
        <h1 className="text-3xl font-extrabold text-brand-navy">
          Vehicle not found
        </h1>
        <Link
          to="/fleet"
          className="mt-6 inline-block font-bold text-brand-gold"
        >
          Back to fleet
        </Link>
      </div>
    );
  }

  return (
    <section className="section-space">
      <div className="container-page">
        <Link
          to="/fleet"
          className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-brand-gold"
        >
          <ArrowLeft size={17} />
          Back to fleet
        </Link>

        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_.9fr]">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative overflow-hidden rounded-3xl border border-brand-gold/15 bg-slate-100 shadow-[0_25px_60px_-20px_rgba(11,18,32,0.3)]"
          >
            <span className="absolute left-5 top-5 z-10 rounded-full bg-brand-navy/90 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-brand-gold backdrop-blur-sm">
              {car.type}
            </span>
            <motion.img
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6 }}
              src={car.image}
              alt={car.name}
              className="h-[360px] w-full object-cover sm:h-[520px]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          >
            <span className="badge-gold">{car.category}</span>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-brand-navy">
              {car.name}
            </h1>

            <p className="mt-4 leading-7 text-slate-500">{car.description}</p>

            <div className="mt-7 grid grid-cols-2 gap-3">
              <motion.div whileHover={{ y: -4 }} className="stat-tile">
                <Users className="mb-3 text-brand-gold" size={22} />
                <p className="text-xs text-slate-500">Passenger capacity</p>
                <p className="mt-1 font-extrabold text-brand-navy">
                  {car.seats} seats
                </p>
              </motion.div>

              <motion.div whileHover={{ y: -4 }} className="stat-tile">
                <BriefcaseBusiness className="mb-3 text-brand-gold" size={22} />
                <p className="text-xs text-slate-500">Luggage capacity</p>
                <p className="mt-1 font-extrabold text-brand-navy">
                  {car.bags} bags
                </p>
              </motion.div>
            </div>

            <div className="card-elevated mt-7 p-5">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-sm text-slate-500">Starting from</p>
                  <p className="mt-1 text-3xl font-extrabold text-brand-navy">
                    ₹{car.price}
                    <span className="text-sm font-medium text-slate-400">
                      {" "}
                      / km
                    </span>
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-sm text-slate-500">Rating</p>
                  <p className="mt-1 flex items-center justify-end gap-1 font-extrabold text-brand-navy">
                    <Star size={16} className="fill-brand-gold text-brand-gold" />
                    {car.rating}
                  </p>
                </div>
              </div>

              <Button to={`/booking?car=${car.id}`} className="mt-6 w-full">
                Book this vehicle
              </Button>
            </div>

            <div className="mt-7">
              <h2 className="text-lg font-extrabold text-brand-navy">
                Vehicle features
              </h2>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {car.features.map((feature) => (
                  <p
                    key={feature}
                    className="flex items-center gap-2 text-sm text-slate-600"
                  >
                    <CheckCircle2 size={17} className="shrink-0 text-brand-gold" />
                    {feature}
                  </p>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3 rounded-2xl border border-brand-gold/20 bg-brand-navy p-5 text-white">
              <ShieldCheck className="shrink-0 text-brand-gold" size={26} />
              <p className="text-sm leading-6 text-slate-200">
                Every booking includes a professional driver and customer
                support throughout your journey.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );

}