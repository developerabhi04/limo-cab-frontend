import { CalendarDays, MapPin, Navigation, Search } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchBox() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    pickup: "",
    drop: "",
    date: "",
    time: "",
  });

  const updateField = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const params = new URLSearchParams(form);
    navigate(`/fleet?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white p-3 shadow-2xl sm:p-4"
    >
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5">
        <label className="relative">
          <MapPin
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-orange"
          />
          <input
            name="pickup"
            value={form.pickup}
            onChange={updateField}
            placeholder="Pickup location"
            className="input-control pl-10"
            required
          />
        </label>

        <label className="relative">
          <Navigation
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-orange"
          />
          <input
            name="drop"
            value={form.drop}
            onChange={updateField}
            placeholder="Drop location"
            className="input-control pl-10"
            required
          />
        </label>

        <label className="relative">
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
        </label>

        <input
          name="time"
          type="time"
          value={form.time}
          onChange={updateField}
          className="input-control"
          required
        />

        <button type="submit" className="btn-primary">
          <Search size={18} />
          Find a Cab
        </button>
      </div>
    </form>
  );
}
