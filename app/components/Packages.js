import React from "react";
import { StarIcon, CalendarIcon, CheckIcon } from "./Icons";

const packages = [
  {
    title: "Mediterranean Explorer",
    days: 10,
    price: 2499,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=1200&auto=format&fit=crop",
    features: ["Santorini & Mykonos", "All meals included", "Private yacht tour", "Ancient ruins visit"],
  },
  {
    title: "Bali Adventure",
    days: 7,
    price: 1799,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1518544801976-3e188ae9f8d2?q=80&w=1200&auto=format&fit=crop",
    features: ["Temple tours", "Rice terrace trek", "Beach relaxation", "Cultural workshops"],
  },
  {
    title: "Alpine Escape",
    days: 8,
    price: 3299,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200&auto=format&fit=crop",
    features: ["Mountain railways", "Lake cruises", "Hiking trails", "Luxury hotels"],
  },
];

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const Packages = () => {
  return (
    <section id="packages" className="mx-auto max-w-6xl px-6">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">Exclusive packages</h2>
          <p className="mt-1 text-sm text-zinc-600">Best value curated trips</p>
        </div>
      </div>
      <div className="grid grid-flow-col auto-cols-[85%] gap-6 overflow-x-auto pb-2 sm:auto-cols-[55%] md:auto-cols-[45%] lg:auto-cols-[32%]">
        {packages.map((p) => (
          <div
            key={p.title}
            className="flex h-full flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-0 shadow-sm"
          >
            <div className="relative">
              <div className="h-44 w-full rounded-t-2xl bg-cover bg-center" style={{ backgroundImage: `url(${p.image})` }} />
              <div className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-xs font-semibold text-zinc-900 shadow ring-1 ring-zinc-200">
                <StarIcon className="h-4 w-4 text-yellow-400" /> {p.rating}
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <div className="mt-2 flex items-center gap-2 text-sm text-zinc-600">
                <CalendarIcon className="h-4 w-4" /> {p.days} Days
              </div>
              <div className="mt-4 space-y-2 text-sm text-zinc-700">
                {p.features.map((f) => (
                  <div key={f} className="flex items-center gap-2">
                    <CheckIcon className="h-4 w-4 text-[var(--brand)]" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="px-6 pb-6 text-2xl font-bold">{currencyFormatter.format(p.price)}</span>
              <button className="m-6 ml-auto rounded-full bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-dark)]">
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Packages;


