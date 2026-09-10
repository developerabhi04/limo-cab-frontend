import {
  ArrowLeft,
  BriefcaseBusiness,
  CheckCircle2,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Button from "../components/Button";
import { cars } from "../data/cars";

export default function CarDetails() {
  const { id } = useParams();
  const car = cars.find((item) => item.id === id);

  if (!car) {
    return (
      <div className="container-page py-24 text-center">
        <h1 className="text-3xl font-extrabold">Vehicle not found</h1>
        <Link to="/fleet" className="mt-6 inline-block text-brand-orange">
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
          className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-brand-orange"
        >
          <ArrowLeft size={17} />
          Back to fleet
        </Link>

        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_.9fr]">
          <div className="overflow-hidden rounded-3xl bg-slate-100">
            <img
              src={car.image}
              alt={car.name}
              className="h-[360px] w-full object-cover sm:h-[520px]"
            />
          </div>

          <div>
            <span className="rounded-full bg-orange-50 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-brand-orange">
              {car.category}
            </span>

            <h1 className="mt-5 text-4xl font-extrabold text-brand-dark">
              {car.name}
            </h1>

            <p className="mt-4 leading-7 text-slate-500">{car.description}</p>

            <div className="mt-7 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-slate-50 p-4">
                <Users className="mb-3 text-brand-orange" size={22} />
                <p className="text-xs text-slate-500">Passenger capacity</p>
                <p className="mt-1 font-extrabold">{car.seats} seats</p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4">
                <BriefcaseBusiness
                  className="mb-3 text-brand-orange"
                  size={22}
                />
                <p className="text-xs text-slate-500">Luggage capacity</p>
                <p className="mt-1 font-extrabold">{car.bags} bags</p>
              </div>
            </div>

            <div className="mt-7 rounded-2xl border border-slate-100 p-5">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-sm text-slate-500">Starting from</p>
                  <p className="mt-1 text-3xl font-extrabold text-brand-orange">
                    ₹{car.price}
                    <span className="text-sm font-medium text-slate-400">
                      {" "}
                      / km
                    </span>
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-sm text-slate-500">Rating</p>
                  <p className="mt-1 font-extrabold">★ {car.rating}</p>
                </div>
              </div>

              <Button to={`/booking?car=${car.id}`} className="mt-6 w-full">
                Book this vehicle
              </Button>
            </div>

            <div className="mt-7">
              <h2 className="text-lg font-extrabold">Vehicle features</h2>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {car.features.map((feature) => (
                  <p
                    key={feature}
                    className="flex items-center gap-2 text-sm text-slate-600"
                  >
                    <CheckCircle2 size={17} className="text-brand-orange" />
                    {feature}
                  </p>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3 rounded-2xl bg-brand-navy p-5 text-white">
              <ShieldCheck className="shrink-0 text-orange-300" size={26} />
              <p className="text-sm leading-6 text-slate-200">
                Every booking includes a professional driver and customer
                support throughout your journey.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
