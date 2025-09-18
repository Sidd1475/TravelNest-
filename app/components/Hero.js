"use client";

import React from "react";

const Hero = () => {
  return (
    <section
      className="relative h-[70vh] min-h-[520px] w-full overflow-hidden rounded-3xl bg-center bg-cover shadow-sm ring-1 ring-zinc-200"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2000&auto=format&fit=crop)",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
      <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-6 text-center text-white">
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl md:text-6xl drop-shadow">
          Explore the World with TravelNest
        </h1>
        <p className="mt-4 max-w-3xl text-base sm:text-lg md:text-xl text-white/90">
          Affordable packages, trusted trips, and unforgettable memories await your next adventure
        </p>
        <div className="mt-10 flex gap-3">
          <a
            href="#packages"
            className="inline-flex items-center rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--brand-dark)]"
          >
            Plan Your Trip
          </a>
          <a
            href="#destinations"
            className="inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--brand)] ring-1 ring-inset ring-white/0 backdrop-blur transition hover:bg-white/90"
          >
            Browse Destinations
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;


