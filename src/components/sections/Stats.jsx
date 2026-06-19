import React from "react";
import { stats } from "../../data/properties";

export default function Stats() {
  return (
    <section className="bg-brand-700 py-14 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map(({ value, label }) => (
          <div key={label}>
            <p className="font-display text-4xl font-bold text-gold-400 mb-1">{value}</p>
            <p className="text-white/70 text-sm font-medium">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
