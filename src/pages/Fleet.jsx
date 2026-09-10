import { SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import CarCard from "../components/CarCard";
import PageHeader from "../components/PageHeader";
import { cars } from "../data/cars";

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
      <PageHeader
        eyebrow="Our fleet"
        title="Choose the right vehicle"
        description="Compare comfortable sedans, spacious SUVs, luxury cars and group vehicles for your next journey."
      />

      <section className="section-space">
        <div className="container-page">
          {(searchParams.get("pickup") || searchParams.get("drop")) && (
            <div className="mb-8 rounded-2xl border border-orange-100 bg-orange-50 p-5">
              <p className="text-sm font-bold text-brand-dark">Your search</p>
              <p className="mt-1 text-sm text-slate-600">
                {searchParams.get("pickup")} → {searchParams.get("drop")}
              </p>
            </div>
          )}

          <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2">
              <SlidersHorizontal size={18} className="text-brand-orange" />
              {["all", "sedan", "suv", "luxury", "traveller"].map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`rounded-full px-4 py-2 text-sm font-bold capitalize transition ${
                    category === item
                      ? "bg-brand-orange text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-orange-50 hover:text-brand-orange"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold outline-none focus:border-brand-orange"
            >
              <option value="default">Recommended</option>
              <option value="low">Price: Low to high</option>
              <option value="high">Price: High to low</option>
            </select>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>

          {filteredCars.length === 0 && (
            <div className="rounded-2xl bg-slate-50 py-20 text-center">
              <p className="font-bold text-slate-700">
                No vehicles found in this category.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
