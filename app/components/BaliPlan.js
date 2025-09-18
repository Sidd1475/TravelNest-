import React from "react";

const itinerary = [
  {
    day: 1,
    title: "Arrival in Bali & Ubud Transfer",
    details:
      "Arrive at Ngurah Rai International Airport, private transfer to Ubud. Evening at leisure exploring Ubud Market.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
  },
  {
    day: 2,
    title: "Temples & Rice Terraces",
    details:
      "Visit Tirta Empul, Tegallalang Rice Terraces, and Tegenungan Waterfall. Optional swing experience.",
    image:
      "https://images.unsplash.com/photo-1494475673543-6a6a27143b22?q=80&w=1200&auto=format&fit=crop",
  },
  {
    day: 3,
    title: "Mount Batur Sunrise & Coffee Tour",
    details:
      "Early morning trek to Mount Batur for sunrise views, followed by a local coffee plantation tasting.",
    image:
      "https://images.unsplash.com/photo-1518544801976-3e188ae9f8d2?q=80&w=1200&auto=format&fit=crop",
  },
  {
    day: 4,
    title: "Nusa Dua Beaches & Watersports",
    details:
      "Transfer to the south. Enjoy Nusa Dua's pristine beaches, optional snorkeling or parasailing.",
    image:
      "https://images.unsplash.com/photo-1526481280698-8fcc13fd2314?q=80&w=1200&auto=format&fit=crop",
  },
  {
    day: 5,
    title: "Uluwatu Temple & Kecak Dance",
    details:
      "Cliffside temple visit at golden hour, Kecak fire dance performance, and seafood dinner at Jimbaran Bay.",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop",
  },
  {
    day: 6,
    title: "Seminyak Shopping & Beach Clubs",
    details:
      "Explore boutiques in Seminyak and unwind at a beach club for sunset.",
    image:
      "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?q=80&w=1200&auto=format&fit=crop",
  },
  {
    day: 7,
    title: "Departure",
    details:
      "Free morning, checkout and private transfer to the airport.",
    image:
      "https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?q=80&w=1200&auto=format&fit=crop",
  },
];

const BaliPlan = () => {
  return (
    <section id="bali" className="mx-auto max-w-6xl px-6">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">Bali, Indonesia Travel Plan</h2>
          <p className="mt-1 text-sm text-zinc-600">7-day sample itinerary with highlights</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {itinerary.map((i) => (
          <div key={i.day} className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
            <div className="h-40 w-full bg-cover bg-center" style={{ backgroundImage: `url(${i.image})` }} />
            <div className="p-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-700">
                Day {i.day}
              </div>
              <h3 className="mt-3 text-lg font-semibold">{i.title}</h3>
              <p className="mt-2 text-sm text-zinc-600">{i.details}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BaliPlan;



