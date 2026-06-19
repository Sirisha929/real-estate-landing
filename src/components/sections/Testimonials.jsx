import React from "react";
import { testimonials } from "../../data/properties";

export default function Testimonials() {
  return (
    <section className="py-20 px-6 bg-brand-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Client Stories
          </p>
          <h2 className="font-display text-4xl font-bold text-white">
            Homes Found, Lives Changed
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(({ id, name, role, quote, avatar }) => (
            <div
              key={id}
              className="bg-white/5 border border-white/10 rounded-2xl p-7 flex flex-col gap-5 hover:bg-white/10 transition-colors"
            >
              <p className="text-white/80 leading-relaxed text-sm">"{quote}"</p>
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-10 h-10 rounded-full bg-gold-400 flex items-center justify-center text-white font-bold text-sm">
                  {avatar}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{name}</p>
                  <p className="text-white/50 text-xs">{role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
