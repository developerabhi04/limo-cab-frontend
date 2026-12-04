// src/pages/NotFound.jsx

import { Link, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import Seo from "../components/Seo";

const LINKS = [
  { title: "Home", path: "/" },
  { title: "Services", path: "/services" },
  { title: "Our fleet", path: "/fleet" },
  { title: "Book a cab", path: "/booking" },
  { title: "Contact us", path: "/contact" },
];

export default function NotFound() {
  const location = useLocation();

  return (
    <>
      <Seo
        title="Page not found | Limo Cab Service"
        description="The page you requested could not be found."
        path={location.pathname}
        noindex
      />

      <main className="flex min-h-[60vh] items-center bg-slate-50 py-16">
        <div className="container-page text-center">
          <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-brand-orange">
            Error 404
          </p>

          <h1 className="mt-4 text-3xl font-extrabold text-brand-navy sm:text-5xl">
            Page not found
          </h1>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-500">
            The page you are looking for does not exist or has moved.
            Use one of the links below to continue.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {LINKS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-brand-navy transition hover:border-orange-300 hover:shadow-md"
              >
                {item.title}
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="text-orange-500"
                />
              </Link>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}