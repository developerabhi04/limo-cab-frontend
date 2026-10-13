import {
  ArrowLeft,
  ArrowRight,
  CarFront,
  CheckCircle2,
  Luggage,
  Star,
  Users,
} from "lucide-react";

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";

import Button from "../components/Button";
import Seo from "../components/Seo";
import { getCarById } from "../services/carService";


export default function CarDetails() {
  const { id } = useParams();

  const [car, setCar] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");


  useEffect(() => {
    let ignore = false;

    async function loadCar() {
      setIsLoading(true);
      setLoadError("");

      try {
        const data = await getCarById(id);

        if (!ignore) {
          setCar(data);
        }
      } catch (error) {
        if (!ignore) {
          setCar(null);
          setLoadError(
            error.message ||
            "The vehicle you requested does not exist or may have been removed."
          );
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    if (!id) {
      setCar(null);
      setLoadError("Vehicle ID is missing.");
      setIsLoading(false);
      return;
    }

    loadCar();

    return () => {
      ignore = true;
    };
  }, [id]);


  if (isLoading) {
    return (
      <section className="section-space">
        <div className="container-page">
          <div className="mx-auto max-w-5xl animate-pulse">
            <div className="h-5 w-36 rounded bg-slate-200" />
            <div className="mt-5 h-12 w-4/5 rounded bg-slate-200" />
            <div className="mt-8 h-[280px] rounded-3xl bg-slate-200 sm:h-[430px]" />
          </div>
        </div>
      </section>
    );
  }


  if (loadError || !car) {
    return (
      <section className="section-space">
        <div className="container-page text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-gold">
            Vehicle unavailable
          </p>

          <h1 className="mt-3 text-3xl font-extrabold text-brand-navy">
            Vehicle not found
          </h1>

          <p className="mx-auto mt-4 max-w-md leading-7 text-slate-500">
            {loadError ||
              "The vehicle you requested does not exist or may have been removed."}
          </p>

          <Button to="/fleet" className="mt-7">
            Back to fleet
          </Button>
        </div>
      </section>
    );
  }


  const features = Array.isArray(car.features) ? car.features : [];


  return (
    <>
      <Seo
        title={`${car.name} - Cab Rental`}
        description={
          car.description ||
          `Book ${car.name} with LimoCab for comfortable local, airport and outstation travel.`
        }
        keywords={`${car.name}, ${car.type}, cab rental, Delhi NCR cab, LimoCab`}
        path={`/fleet/${car.id}`}
      />

      <section className="relative overflow-hidden bg-brand-navy py-14 text-white sm:py-20">
        <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-brand-gold/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-brand-gold/10 blur-3xl" />

        <div className="container-page relative z-10">
          <Link
            to="/fleet"
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-300 transition hover:text-brand-gold"
          >
            <ArrowLeft size={17} />
            Back to fleet
          </Link>

          <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
            >
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-gold">
                {car.category || "LimoCab fleet"}
              </p>

              <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
                {car.name}
              </h1>

              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">
                {car.description ||
                  "A comfortable and reliable vehicle for your next journey."}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-5 text-sm font-semibold text-slate-200">
                <span className="flex items-center gap-2">
                  <Users size={18} className="text-brand-gold" />
                  {car.seats || 0} seats
                </span>

                <span className="flex items-center gap-2">
                  <Luggage size={18} className="text-brand-gold" />
                  {car.bags || 0} bags
                </span>

                <span className="flex items-center gap-2">
                  <Star
                    size={18}
                    className="fill-brand-gold text-brand-gold"
                  />
                  {car.rating || "N/A"} rating
                </span>
              </div>

              {/* <p className="mt-8 text-3xl font-extrabold text-brand-gold">
                ₹{car.price}/km
              </p> */}

              <Button
                to={`/booking?car=${encodeURIComponent(car.id)}`}
                className="mt-7"
              >
                Book this vehicle
                <ArrowRight size={17} />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, ease: "easeOut", delay: 0.1 }}
              className="overflow-hidden rounded-3xl border border-white/10 shadow-elevated"
            >
              <img
                src={car.image}
                alt={car.name}
                className="h-[300px] w-full object-cover sm:h-[420px]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-space bg-slate-50">
        <div className="container-page">
          <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_340px]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="card-elevated p-6 sm:p-8"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gold/10 text-brand-gold">
                  <CarFront size={22} />
                </div>

                <div>
                  <h2 className="text-2xl font-extrabold text-brand-navy">
                    Vehicle features
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Comfort and convenience for your journey.
                  </p>
                </div>
              </div>

              {features.length > 0 ? (
                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  {features.map((feature, index) => (
                    <div
                      key={`${feature}-${index}`}
                      className="flex items-start gap-3 rounded-xl bg-slate-50 p-4"
                    >
                      <CheckCircle2
                        size={19}
                        className="mt-0.5 shrink-0 text-brand-gold"
                      />
                      <span className="text-sm font-semibold leading-6 text-slate-600">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-7 rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                  Vehicle features will be updated soon.
                </p>
              )}
            </motion.div>

            <motion.aside
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="card-elevated h-fit p-6"
            >
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-gold">
                Ready to travel?
              </p>

              <h2 className="mt-3 text-2xl font-extrabold text-brand-navy">
                Reserve {car.name}
              </h2>

              <p className="mt-4 leading-7 text-slate-500">
                Tell us your pickup, destination, travel date and passenger
                count. Our team will confirm your booking shortly.
              </p>

              <Button
                to={`/booking?car=${encodeURIComponent(car.id)}`}
                className="mt-6 w-full"
              >
                Book this vehicle
                <ArrowRight size={17} />
              </Button>
            </motion.aside>
          </div>
        </div>
      </section>
    </>
  );
}