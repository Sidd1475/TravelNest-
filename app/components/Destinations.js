import React from "react";

const destinations = [
  {
    name: "Santorini, Greece",
    description:
      "Experience breathtaking sunsets and charming white-washed buildings of this iconic island.",
    image:
      "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Bali, Indonesia",
    description:
      "Discover ancient temples, lush rice terraces, and pristine beaches in this tropical paradise.",
    image:
      "https://images.unsplash.com/photo-1518544801976-3e188ae9f8d2?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Swiss Alps",
    description:
      "Marvel at snow-capped peaks, crystal-clear lakes, and picturesque Alpine villages.",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Kyoto, Japan",
    description:
      "Stroll through serene temples and seasonal gardens steeped in centuries-old tradition.",
    image:
      "https://images.unsplash.com/photo-1549693578-d683be217e58?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Maldives",
    description:
      "Rejuvenate in overwater villas above turquoise lagoons and sugar-sand beaches.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Dubai, UAE",
    description:
      "Experience futuristic skylines, luxury shopping, and golden desert adventures.",
    image:
      "https://images.unsplash.com/photo-1504274066651-8d31a536b11a?q=80&w=1200&auto=format&fit=crop",
  },
];

const Destinations = () => {
  return (
    <section id="destinations" className="mx-auto max-w-6xl px-6">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">Popular destinations</h2>
          <p className="mt-1 text-sm text-zinc-600">Find your next getaway</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {destinations.map((d) => (
          <div
            key={d.name}
            className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-md"
          >
            <div
              className="h-56 w-full bg-cover bg-center transition duration-300 group-hover:scale-105"
              style={{ backgroundImage: `url(${d.image})` }}
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold">{d.name}</h3>
              <p className="mt-2 text-sm text-zinc-600 line-clamp-2">{d.description}</p>
              <div className="mt-5">
                <a href="#packages" className="inline-flex h-11 items-center justify-center rounded-full bg-[var(--brand)] px-5 text-sm font-semibold text-white hover:bg-[var(--brand-dark)]">View More</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Destinations;


