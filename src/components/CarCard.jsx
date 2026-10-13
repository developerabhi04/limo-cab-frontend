import { Link } from "react-router-dom";
import { ArrowRight, BriefcaseBusiness, Star, Users } from "lucide-react";
import { motion } from "framer-motion";
import TiltCard from "./TiltCard";

export default function CarCard({ car }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <TiltCard className="group overflow-hidden">
        <div className="relative overflow-hidden">
          <img
            src={car.image}
            alt={car.name}
            className="h-56 w-full object-cover transition duration-500 group-hover:scale-110"
          />

          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold capitalize text-brand-dark shadow"
          >
            {car.type}
          </motion.span>

          <motion.span
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-brand-navy px-3 py-1 text-xs font-bold text-white"
          >
            <Star size={13} className="fill-yellow-400 text-yellow-400" />
            {car.rating}
          </motion.span>
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-xl font-extrabold text-brand-dark">
                {car.name}
              </h3>
              <p className="mt-1 text-sm text-slate-500">{car.category}</p>
            </div>

            {/* <div className="text-right">
              <p className="text-lg font-extrabold text-brand-orange">
                ₹{car.price}
              </p>
              <p className="text-xs text-slate-400">per km</p>
            </div> */}
          </div>

          <div className="mt-5 flex flex-wrap gap-4 border-y border-slate-100 py-4 text-sm text-slate-500">
            <span className="flex items-center gap-2">
              <Users size={16} />
              {car.seats} seats
            </span>

            <span className="flex items-center gap-2">
              <BriefcaseBusiness size={16} />
              {car.bags} bags
            </span>
          </div>

          <Link
            to={`/fleet/${car.id}`}
            className="mt-5 flex items-center justify-between font-bold text-brand-dark transition hover:text-brand-orange"
          >
            View details
            <ArrowRight
              size={19}
              className="transition group-hover:translate-x-1"
            />
          </Link>
        </div>
      </TiltCard>
    </motion.div>
  );
}