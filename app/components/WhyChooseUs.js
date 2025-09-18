import React from "react";
import { CompassIcon, DollarIcon, SupportIcon, SuitcaseIcon } from "./Icons";

const features = [
  {
    title: "Expert Guides",
    desc: "Local experts for authentic experiences.",
    icon: CompassIcon,
    image:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Best Prices",
    desc: "Transparent pricing. No hidden fees.",
    icon: DollarIcon,
    image:
      "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "24/7 Support",
    desc: "We’re here whenever you need.",
    icon: SupportIcon,
    image:
      "https://images.unsplash.com/photo-1525182008055-f88b95ff7980?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Custom Itineraries",
    desc: "Trips tailored to your style.",
    icon: SuitcaseIcon,
    image:
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=1200&auto=format&fit=crop",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="mx-auto max-w-6xl px-6">
      <div className="mb-6 rounded-3xl bg-gradient-to-b from-[rgba(37,99,235,0.06)] to-transparent p-2 text-center">
        <h2 className="text-2xl font-bold sm:text-3xl">Why choose TravelNest</h2>
        <p className="mt-1 text-sm text-zinc-600">Everything you need for a perfect trip</p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <div key={f.title} className="overflow-hidden rounded-2xl border border-zinc-200 bg-white text-center shadow-sm">
            <div className="h-28 w-full bg-cover bg-center" style={{ backgroundImage: `url(${f.image})` }} />
            <div className="p-8">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-b from-[var(--brand)] to-[var(--brand-dark)] text-white shadow-sm">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold sm:text-xl">{f.title}</h3>
              <p className="mt-1 text-[15px] text-zinc-700">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;


