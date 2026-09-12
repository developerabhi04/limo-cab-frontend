import { SlidersHorizontal, CarFront } from "lucide-react";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import CarCard from "../components/CarCard";
import PageHeader from "../components/PageHeader";
import Seo from "../components/Seo";
import { cars } from "../data/cars";

const categories = ["all", "sedan", "suv", "luxury", "traveller"];

export default function Fleet() {
  const [searchParams] = useSearchParams();
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  const filteredCars = useMemo(() => {
    let result =
      category === "all"
        ? [...cars]
        : cars.filter((car) => car.type === category);

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [category, sort]);

  return (
    <>
      <Seo
        title="Our Fleet - Sedans, SUVs, Luxury Cars & Travellers"
        description="Browse and compare Limo Cab Service's fleet of sedans, SUVs, luxury cars and travellers. Transparent per-km pricing and professional drivers in Delhi NCR."
        keywords="cab fleet Delhi NCR, sedan rental, SUV rental Gurugram, luxury car rental, traveller rental"
        path="/fleet"
      />

      <PageHeader
        eyebrow="Our fleet"
        title="Choose the right vehicle"
        description="Compare comfortable sedans, spacious SUVs, luxury cars and group vehicles for your next journey."
      />

      <section className="section-space relative overflow-hidden">
        <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-brand-gold/10 blur-3xl animate-blob-slow" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-brand-navy/5 blur-3xl animate-blob" />

        <div className="container-page relative z-10">
          {(searchParams.get("pickup") || searchParams.get("drop")) && (
            <div className="mb-8 flex animate-rise items-center gap-4 rounded-2xl border border-brand-gold/25 bg-brand-navy px-5 py-4 text-white">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gold/15 text-brand-gold">
                <CarFront size={19} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-brand-gold">
                  Your search
                </p>
                <p className="mt-0.5 text-sm font-semibold text-slate-100">
                  {searchParams.get("pickup")} → {searchParams.get("drop")}
                </p>
              </div>
            </div>
          )}

          <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_8px_24px_-12px_rgba(11,18,32,0.15)] sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 flex h-9 w-9 items-center justify-center rounded-full bg-brand-navy/5 text-brand-navy">
                <SlidersHorizontal size={16} />
              </span>
              {categories.map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`rounded-full px-4 py-2 text-sm font-bold capitalize transition-all duration-200 ${category === item
                      ? "bg-brand-navy text-white shadow-md"
                      : "bg-slate-100 text-slate-600 hover:bg-brand-gold/10 hover:text-brand-navy"
                    }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-brand-navy outline-none transition focus:border-brand-gold focus:bg-white focus:ring-2 focus:ring-brand-gold/20"
            >
              <option value="default">Recommended</option>
              <option value="low">Price: Low to high</option>
              <option value="high">Price: High to low</option>
            </select>
          </div>

          <div className="mb-5 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
            <p className="text-sm font-semibold text-slate-500">
              Showing {filteredCars.length}{" "}
              {filteredCars.length === 1 ? "vehicle" : "vehicles"}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCars.map((car, index) => (
              <div
                key={car.id}
                className="animate-rise"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <CarCard car={car} />
              </div>
            ))}
          </div>

          {filteredCars.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 py-20 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-navy/5 text-brand-navy">
                <CarFront size={24} />
              </div>
              <p className="font-bold text-slate-700">
                No vehicles found in this category.
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Try a different category or clear your filters.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
