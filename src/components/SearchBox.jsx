import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  CarFront,
  Clock3,
  Luggage,
  MapPin,
  Navigation,
  Plane,
  Search,
  Users,
} from "lucide-react";

const initialForm = {
  tripType: "local",
  journeyType: "one-way",
  pickup: "",
  drop: "",
  date: "",
  time: "",
  returnDate: "",
  returnTime: "",
  passengers: "1",
  luggage: "0",
  vehicle: "any",
};

const tabs = [
  {
    id: "local",
    label: "Local ride",
    icon: CarFront,
  },
  {
    id: "airport",
    label: "Airport transfer",
    icon: Plane,
  },
  {
    id: "outstation",
    label: "Outstation",
    icon: Navigation,
  },
];

function FieldError({ message }) {
  if (!message) return null;

  return (
    <p className="mt-1 text-xs font-medium text-red-600" role="alert">
      {message}
    </p>
  );
}

function FieldLabel({ children, htmlFor, required = false }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block text-xs font-extrabold uppercase tracking-wide text-slate-600"
    >
      {children}
      {required && <span className="ml-1 text-red-500">*</span>}
    </label>
  );
}

export default function SearchBox() {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [showAdvanced, setShowAdvanced] = useState(false);

  const isRoundTrip = form.journeyType === "round-trip";

  const updateField = (event) => {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));

    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: "",
    }));
  };

  const updateTab = (tripType) => {
    setForm((currentForm) => ({
      ...currentForm,
      tripType,
    }));

    setErrors({});
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!form.pickup.trim()) {
      nextErrors.pickup = "Enter your pickup location.";
    }

    if (!form.drop.trim()) {
      nextErrors.drop = "Enter your destination.";
    }

    if (!form.date) {
      nextErrors.date = "Select your travel date.";
    }

    if (!form.time) {
      nextErrors.time = "Select your pickup time.";
    }

    if (isRoundTrip && !form.returnDate) {
      nextErrors.returnDate = "Select your return date.";
    }

    if (isRoundTrip && !form.returnTime) {
      nextErrors.returnTime = "Select your return time.";
    }

    if (form.pickup.trim().toLowerCase() === form.drop.trim().toLowerCase()) {
      nextErrors.drop = "Pickup and drop locations must be different.";
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const formErrors = validateForm();

    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    const params = new URLSearchParams({
      tripType: form.tripType,
      journeyType: form.journeyType,
      pickup: form.pickup,
      drop: form.drop,
      date: form.date,
      time: form.time,
      passengers: form.passengers,
      luggage: form.luggage,
      vehicle: form.vehicle,
    });

    if (isRoundTrip) {
      params.set("returnDate", form.returnDate);
      params.set("returnTime", form.returnTime);
    }

    navigate(`/fleet?${params.toString()}`);
  };

  return (
    <div className="relative z-20">
      <div className="overflow-hidden rounded-3xl border border-white/30 bg-white shadow-2xl">
        <div className="border-b border-slate-100 bg-slate-50 px-4 pt-4 sm:px-6 sm:pt-6">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = form.tripType === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => updateTab(tab.id)}
                  className={`flex min-w-max items-center gap-2 rounded-t-xl px-4 py-3 text-sm font-extrabold transition sm:px-5 ${active
                    ? "bg-white text-brand-orange shadow-sm"
                    : "text-slate-500 hover:text-brand-orange"
                    }`}
                >
                  <Icon size={17} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-6">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-brand-dark sm:text-2xl">
                Find your perfect ride
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Get a comfortable cab for your next journey.
              </p>
            </div>

            <div className="flex rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() =>
                  setForm((currentForm) => ({
                    ...currentForm,
                    journeyType: "one-way",
                    returnDate: "",
                    returnTime: "",
                  }))
                }
                className={`rounded-lg px-3 py-2 text-xs font-bold transition sm:px-4 ${form.journeyType === "one-way"
                  ? "bg-white text-brand-orange shadow-sm"
                  : "text-slate-500"
                  }`}
              >
                One way
              </button>

              <button
                type="button"
                onClick={() =>
                  setForm((currentForm) => ({
                    ...currentForm,
                    journeyType: "round-trip",
                  }))
                }
                className={`rounded-lg px-3 py-2 text-xs font-bold transition sm:px-4 ${form.journeyType === "round-trip"
                  ? "bg-white text-brand-orange shadow-sm"
                  : "text-slate-500"
                  }`}
              >
                Round trip
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <FieldLabel htmlFor="pickup" required>
                Pickup location
              </FieldLabel>

              <div className="relative">
                <MapPin
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-orange"
                />

                <input
                  id="pickup"
                  name="pickup"
                  value={form.pickup}
                  onChange={updateField}
                  placeholder={
                    form.tripType === "airport"
                      ? "Airport or hotel"
                      : "Pickup location"
                  }
                  className={`input-control pl-10 ${errors.pickup ? "border-red-500" : ""
                    }`}
                  aria-invalid={Boolean(errors.pickup)}
                  aria-describedby={errors.pickup ? "pickup-error" : undefined}
                />
              </div>

              <FieldError message={errors.pickup} />
            </div>

            <div className="lg:col-span-3">
              <FieldLabel htmlFor="drop" required>
                Drop location
              </FieldLabel>

              <div className="relative">
                <Navigation
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-orange"
                />

                <input
                  id="drop"
                  name="drop"
                  value={form.drop}
                  onChange={updateField}
                  placeholder={
                    form.tripType === "airport"
                      ? "Airport terminal or destination"
                      : "Drop location"
                  }
                  className={`input-control pl-10 ${errors.drop ? "border-red-500" : ""
                    }`}
                  aria-invalid={Boolean(errors.drop)}
                  aria-describedby={errors.drop ? "drop-error" : undefined}
                />
              </div>

              <FieldError message={errors.drop} />
            </div>

            <div className="lg:col-span-2">
              <FieldLabel htmlFor="date" required>
                Pickup date
              </FieldLabel>

              <div className="relative">
                <CalendarDays
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-orange"
                />

                <input
                  id="date"
                  name="date"
                  type="date"
                  value={form.date}
                  onChange={updateField}
                  min={new Date().toISOString().split("T")[0]}
                  className={`input-control pl-10 ${errors.date ? "border-red-500" : ""
                    }`}
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby={errors.date ? "date-error" : undefined}
                />
              </div>

              <FieldError message={errors.date} />
            </div>

            <div className="lg:col-span-2">
              <FieldLabel htmlFor="time" required>
                Pickup time
              </FieldLabel>

              <div className="relative">
                <Clock3
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-orange"
                />

                <input
                  id="time"
                  name="time"
                  type="time"
                  value={form.time}
                  onChange={updateField}
                  className={`input-control pl-10 ${errors.time ? "border-red-500" : ""
                    }`}
                  aria-invalid={Boolean(errors.time)}
                  aria-describedby={errors.time ? "time-error" : undefined}
                />
              </div>

              <FieldError message={errors.time} />
            </div>

            <div className="lg:col-span-2">
              <FieldLabel htmlFor="passengers">
                Passengers
              </FieldLabel>

              <div className="relative">
                <Users
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-orange"
                />

                <select
                  id="passengers"
                  name="passengers"
                  value={form.passengers}
                  onChange={updateField}
                  className="input-control appearance-none pl-10"
                >
                  <option value="1">1 passenger</option>
                  <option value="2">2 passengers</option>
                  <option value="3">3 passengers</option>
                  <option value="4">4 passengers</option>
                  <option value="5">5 passengers</option>
                  <option value="6">6 passengers</option>
                  <option value="7">7 passengers</option>
                  <option value="8">8 passengers</option>
                  <option value="9">9+ passengers</option>
                </select>
              </div>
            </div>

            <div className="md:col-span-2 lg:col-span-12">
              <button
                type="button"
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="inline-flex items-center gap-2 text-sm font-extrabold text-brand-orange"
                aria-expanded={showAdvanced}
              >
                {showAdvanced ? "Hide" : "Show"} advanced options
                <ArrowRight
                  size={17}
                  className={`transition ${showAdvanced ? "rotate-90" : ""
                    }`}
                />
              </button>
            </div>

            {showAdvanced && (
              <>
                {isRoundTrip && (
                  <>
                    <div className="lg:col-span-3">
                      <FieldLabel htmlFor="returnDate" required>
                        Return date
                      </FieldLabel>

                      <div className="relative">
                        <CalendarDays
                          size={18}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-orange"
                        />

                        <input
                          id="returnDate"
                          name="returnDate"
                          type="date"
                          value={form.returnDate}
                          onChange={updateField}
                          min={form.date || new Date().toISOString().split("T")[0]}
                          className={`input-control pl-10 ${errors.returnDate ? "border-red-500" : ""
                            }`}
                          aria-invalid={Boolean(errors.returnDate)}
                        />
                      </div>

                      <FieldError message={errors.returnDate} />
                    </div>

                    <div className="lg:col-span-3">
                      <FieldLabel htmlFor="returnTime" required>
                        Return time
                      </FieldLabel>

                      <div className="relative">
                        <Clock3
                          size={18}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-orange"
                        />

                        <input
                          id="returnTime"
                          name="returnTime"
                          type="time"
                          value={form.returnTime}
                          onChange={updateField}
                          className={`input-control pl-10 ${errors.returnTime ? "border-red-500" : ""
                            }`}
                          aria-invalid={Boolean(errors.returnTime)}
                        />
                      </div>

                      <FieldError message={errors.returnTime} />
                    </div>
                  </>
                )}

                <div className="lg:col-span-3">
                  <FieldLabel htmlFor="luggage">Luggage</FieldLabel>

                  <div className="relative">
                    <Luggage
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-orange"
                    />

                    <select
                      id="luggage"
                      name="luggage"
                      value={form.luggage}
                      onChange={updateField}
                      className="input-control appearance-none pl-10"
                    >
                      <option value="0">No luggage</option>
                      <option value="1">1 bag</option>
                      <option value="2">2 bags</option>
                      <option value="3">3 bags</option>
                      <option value="4">4+ bags</option>
                    </select>
                  </div>
                </div>

                <div className="lg:col-span-3">
                  <FieldLabel htmlFor="vehicle">Vehicle preference</FieldLabel>

                  <div className="relative">
                    <CarFront
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-orange"
                    />

                    <select
                      id="vehicle"
                      name="vehicle"
                      value={form.vehicle}
                      onChange={updateField}
                      className="input-control appearance-none pl-10"
                    >
                      <option value="any">Any vehicle</option>
                      <option value="sedan">Sedan</option>
                      <option value="suv">SUV</option>
                      <option value="luxury">Luxury car</option>
                      <option value="traveller">Traveller</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            <div className="md:col-span-2 lg:col-span-12">
              <button
                type="submit"
                className="btn-primary w-full py-4 text-base sm:w-auto sm:min-w-[190px]"
              >
                <Search size={19} />
                Find available cabs
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}