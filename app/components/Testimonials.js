"use client";

import React, { useRef, useState, useEffect } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "./Icons";

const reviews = [
  {
    name: "Sarah Johnson",
    location: "New York, USA",
    text:
      "TravelNest made our dream vacation to Santorini absolutely perfect. Every detail was handled with care and the memories will last a lifetime!",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=240&auto=format&fit=crop",
  },
  {
    name: "Michael Chen",
    location: "Toronto, Canada",
    text:
      "The Swiss Alps package exceeded all expectations. The guides were knowledgeable and the accommodations were luxury. Highly recommend!",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=240&auto=format&fit=crop",
  },
  {
    name: "Emma Rodriguez",
    location: "Madrid, Spain",
    text:
      "From booking to returning home, everything was seamless. TravelNest truly understands what makes a vacation special.",
    avatar:
      "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=240&auto=format&fit=crop",
  },
];

const Testimonials = () => {
  const scrollerRef = useRef(null);
  const [active, setActive] = useState(0);
  const scrollBy = (delta) => {
    scrollerRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const onScroll = () => {
      const w = el.querySelector("div")?.clientWidth || 1;
      const idx = Math.round(el.scrollLeft / (w + 16));
      setActive(Math.max(0, Math.min(reviews.length - 1, idx)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <section className="mx-auto max-w-6xl px-6">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold sm:text-3xl">What Our Travelers Say</h2>
        <p className="mt-1 text-sm text-zinc-600">Real experiences from real travelers who trusted us with their dream vacations</p>
      </div>
      <div className="relative">
        <div className="pointer-events-none absolute -left-3 top-1/2 hidden -translate-y-1/2 sm:block">
          <button onClick={() => scrollBy(-320)} className="pointer-events-auto rounded-full border border-zinc-200 bg-white p-2 shadow-sm">
            <ArrowLeftIcon className="h-5 w-5" />
          </button>
        </div>
        <div className="pointer-events-none absolute -right-3 top-1/2 hidden -translate-y-1/2 sm:block">
          <button onClick={() => scrollBy(320)} className="pointer-events-auto rounded-full border border-zinc-200 bg-white p-2 shadow-sm">
            <ArrowRightIcon className="h-5 w-5" />
          </button>
        </div>
        <div ref={scrollerRef} className="grid grid-flow-col auto-cols-[95%] gap-6 overflow-x-auto pb-2 sm:auto-cols-[65%] md:auto-cols-[55%] lg:auto-cols-[33%]">
          {reviews.map((r) => (
            <div key={r.name} className="rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-sm">
              <img
                src={r.avatar}
                alt={r.name}
                className="mx-auto h-14 w-14 rounded-full object-cover ring-2 ring-[var(--brand)]"
                loading="lazy"
              />
              <div className="mt-4 text-4xl text-[var(--brand)]">”</div>
              <p className="mt-3 text-[15px] text-zinc-700 italic">"{r.text}"</p>
              <div className="mt-6 flex items-center justify-center gap-1 text-yellow-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <div className="mt-3 text-base font-semibold text-zinc-900">{r.name}</div>
              <div className="text-sm text-zinc-500">{r.location}</div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-center gap-2">
          {reviews.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 w-2 rounded-full ${i === active ? "bg-zinc-900" : "bg-zinc-300"}`}
              onClick={() => {
                const el = scrollerRef.current;
                if (!el) return;
                const w = el.querySelector("div")?.clientWidth || 1;
                el.scrollTo({ left: i * (w + 16), behavior: "smooth" });
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;


