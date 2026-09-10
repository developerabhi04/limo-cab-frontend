import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CarFront,
  Check,
  MapPin,
  UserRound,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { cars } from "../data/cars";

const steps = [
  { number: 1, label: "Journey" },
  { number: 2, label: "Vehicle" },
  { number: 3, label: "Passenger" },
];

export default function Booking() {
  const [searchParams] = useSearchParams();
  const initialCar = searchParams.get("car") || "";

  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    pickup: "",
    drop: "",
    date: "",
    time: "",
    car: initialCar,
    name: "",
    phone: "",
    email: "",
    notes: "",
  });

  const selectedCar = useMemo(
    () => cars.find((car) => car.id === form.car),
    [form.car],
  );

  const updateField = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const previousStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="section-space">
        <div className="container-page max-w-2xl">
          <div className="rounded-3xl bg-brand-navy px-6 py-14 text-center text-white sm:px-12">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-500">
              <Check size={32} />
            </div>

            <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.2em] text-orange-300">
              Request received
            </p>

            <h1 className="mt-3 text-3xl font-extrabold">
              Your booking request is submitted
            </h1>

            <p className="mx-auto mt-5 max-w-lg leading-7 text-slate-300">
              Our travel coordinator will contact you shortly to confirm the
              vehicle, fare and driver details.
            </p>

            <div className="mx-auto mt-8 max-w-md rounded-2xl bg-white/10 p-5 text-left text-sm">
              <p>
                <span className="text-slate-400">Passenger:</span> {form.name}
              </p>
              <p className="mt-2">
                <span className="text-slate-400">Journey:</span> {form.pickup} →{" "}
                {form.drop}
              </p>
              <p className="mt-2">
                <span className="text-slate-400">Vehicle:</span>{" "}
                {selectedCar?.name}
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-space bg-slate-50">
      <div className="container-page">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange">
              Reserve your ride
            </p>
            <h1 className="text-4xl font-extrabold">Book a cab</h1>
            <p className="mt-4 text-slate-500">
              Complete the details below and our team will confirm your journey.
            </p>
          </div>

          <div className="mb-8 flex items-center justify-center gap-2 sm:gap-8">
            {steps.map((item, index) => (
              <div
                key={item.number}
                className="flex items-center gap-2 sm:gap-8"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-extrabold ${
                      step >= item.number
                        ? "bg-brand-orange text-white"
                        : "bg-white text-slate-400"
                    }`}
                  >
                    {step > item.number ? <Check size={17} /> : item.number}
                  </span>

                  <span
                    className={`hidden text-sm font-bold sm:block ${
                      step >= item.number ? "text-brand-dark" : "text-slate-400"
                    }`}
                  >
                    {item.label}
                  </span>
                </div>

                {index < steps.length - 1 && (
                  <span className="h-px w-8 bg-slate-200 sm:w-16" />
                )}
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl bg-white p-5 shadow-soft sm:p-8"
          >
            {step === 1 && (
              <div>
                <div className="mb-7 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-brand-orange">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <h2 className="text-xl font-extrabold">Your journey</h2>
                    <p className="text-sm text-slate-500">
                      Tell us where and when you want to travel.
                    </p>
                  </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <label>
                    <span className="mb-2 block text-sm font-bold">
                      Pickup location
                    </span>
                    <input
                      name="pickup"
                      value={form.pickup}
                      onChange={updateField}
                      placeholder="e.g. Gurgaon, Sector 17"
                      className="input-control"
                      required
                    />
                  </label>

                  <label>
                    <span className="mb-2 block text-sm font-bold">
                      Drop location
                    </span>
                    <input
                      name="drop"
                      value={form.drop}
                      onChange={updateField}
                      placeholder="e.g. Delhi Airport"
                      className="input-control"
                      required
                    />
                  </label>

                  <label>
                    <span className="mb-2 block text-sm font-bold">Date</span>
                    <div className="relative">
                      <CalendarDays
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-orange"
                      />
                      <input
                        name="date"
                        type="date"
                        value={form.date}
                        onChange={updateField}
                        className="input-control pl-10"
                        required
                      />
                    </div>
                  </label>

                  <label>
                    <span className="mb-2 block text-sm font-bold">Time</span>
                    <input
                      name="time"
                      type="time"
                      value={form.time}
                      onChange={updateField}
                      className="input-control"
                      required
                    />
                  </label>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <div className="mb-7 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-brand-orange">
                    <CarFront size={22} />
                  </div>
                  <div>
                    <h2 className="text-xl font-extrabold">
                      Choose your vehicle
                    </h2>
                    <p className="text-sm text-slate-500">
                      Select the vehicle that suits your journey.
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {cars.map((car) => (
                    <label
                      key={car.id}
                      className={`cursor-pointer overflow-hidden rounded-2xl border-2 transition ${
                        form.car === car.id
                          ? "border-brand-orange bg-orange-50"
                          : "border-slate-100"
                      }`}
                    >
                      <input
                        type="radio"
                        name="car"
                        value={car.id}
                        checked={form.car === car.id}
                        onChange={updateField}
                        className="sr-only"
                        required
                      />

                      <img
                        src={car.image}
                        alt={car.name}
                        className="h-36 w-full object-cover"
                      />

                      <div className="p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="font-extrabold">{car.name}</h3>
                            <p className="mt-1 text-xs text-slate-500">
                              {car.seats} seats · {car.bags} bags
                            </p>
                          </div>

                          <p className="font-extrabold text-brand-orange">
                            ₹{car.price}/km
                          </p>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <div className="mb-7 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-brand-orange">
                    <UserRound size={22} />
                  </div>
                  <div>
                    <h2 className="text-xl font-extrabold">
                      Passenger details
                    </h2>
                    <p className="text-sm text-slate-500">
                      We need these details to confirm your booking.
                    </p>
                  </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <label>
                    <span className="mb-2 block text-sm font-bold">
                      Full name
                    </span>
                    <input
                      name="name"
                      value={form.name}
                      onChange={updateField}
                      placeholder="Your full name"
                      className="input-control"
                      required
                    />
                  </label>

                  <label>
                    <span className="mb-2 block text-sm font-bold">
                      Phone number
                    </span>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={updateField}
                      placeholder="+91 98765 43210"
                      className="input-control"
                      required
                    />
                  </label>

                  <label>
                    <span className="mb-2 block text-sm font-bold">
                      Email address
                    </span>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={updateField}
                      placeholder="you@example.com"
                      className="input-control"
                      required
                    />
                  </label>

                  <label>
                    <span className="mb-2 block text-sm font-bold">
                      Special request
                    </span>
                    <input
                      name="notes"
                      value={form.notes}
                      onChange={updateField}
                      placeholder="Optional"
                      className="input-control"
                    />
                  </label>
                </div>

                <div className="mt-7 rounded-2xl bg-slate-50 p-5">
                  <h3 className="font-extrabold">Booking summary</h3>

                  <div className="mt-4 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
                    <p>
                      <span className="font-bold">From:</span> {form.pickup}
                    </p>
                    <p>
                      <span className="font-bold">To:</span> {form.drop}
                    </p>
                    <p>
                      <span className="font-bold">Date:</span> {form.date}
                    </p>
                    <p>
                      <span className="font-bold">Time:</span> {form.time}
                    </p>
                    <p>
                      <span className="font-bold">Vehicle:</span>{" "}
                      {selectedCar?.name}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-8 flex justify-between gap-3 border-t border-slate-100 pt-6">
              <button
                type="button"
                onClick={previousStep}
                disabled={step === 1}
                className="btn-secondary disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft size={17} />
                Back
              </button>

              {step < 3 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="btn-primary"
                >
                  Continue
                  <ArrowRight size={17} />
                </button>
              ) : (
                <button type="submit" className="btn-primary">
                  Submit booking
                  <Check size={17} />
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
