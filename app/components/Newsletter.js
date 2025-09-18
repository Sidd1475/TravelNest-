"use client";

import React, { useState } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const onSubmit = (e) => {
    e.preventDefault();
    setEmail("");
  };
  return (
    <section className="mx-auto max-w-6xl px-6">
      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-gradient-to-r from-zinc-50 to-white shadow-sm">
        <div className="grid grid-cols-1 items-stretch gap-0 sm:grid-cols-3">
          <div className="relative hidden sm:block">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1526779259212-939e64788e3c?q=80&w=1200&auto=format&fit=crop)",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/80 to-transparent" />
          </div>
          <div className="sm:col-span-2 p-6 sm:p-10">
            <h3 className="text-xl font-semibold sm:text-2xl">Join our newsletter</h3>
            <p className="mt-1 text-[15px] text-zinc-700">Get travel tips and exclusive deals.</p>
            <form onSubmit={onSubmit} className="mt-4 flex w-full items-center gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="h-11 flex-1 rounded-full border border-zinc-300 bg-white px-4 text-sm outline-none focus:border-black"
              />
              <button type="submit" className="h-11 rounded-full bg-[var(--brand)] px-5 text-sm font-semibold text-white hover:bg-[var(--brand-dark)]">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;


