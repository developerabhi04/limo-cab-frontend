import { LockKeyhole, Mail } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/Button";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const updateField = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const submitForm = (event) => {
    event.preventDefault();
    localStorage.setItem("demoUser", JSON.stringify(form));
    navigate("/");
  };

  return (
    <section className="section-space bg-slate-50">
      <div className="container-page max-w-md">
        <div className="rounded-3xl bg-white p-6 shadow-soft sm:p-9">
          <div className="text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange">
              Welcome back
            </p>
            <h1 className="mt-3 text-3xl font-extrabold">
              Login to your account
            </h1>
            <p className="mt-3 text-sm text-slate-500">
              View bookings and manage your travel details.
            </p>
          </div>

          <form onSubmit={submitForm} className="mt-8 space-y-5">
            <label>
              <span className="mb-2 block text-sm font-bold">Email</span>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-orange"
                />
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={updateField}
                  className="input-control pl-10"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </label>

            <label>
              <span className="mb-2 block text-sm font-bold">Password</span>
              <div className="relative">
                <LockKeyhole
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-orange"
                />
                <input
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={updateField}
                  className="input-control pl-10"
                  placeholder="Your password"
                  required
                />
              </div>
            </label>

            <Button type="submit" className="w-full">
              Login
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            New customer?{" "}
            <Link to="/booking" className="font-bold text-brand-orange">
              Book as a guest
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
