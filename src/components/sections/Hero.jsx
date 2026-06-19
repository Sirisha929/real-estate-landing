import React, { useState } from "react";
import { Search } from "lucide-react";

export default function Hero() {
  const [tab, setTab] = useState("Buy");

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80')",
        }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-900/70 via-brand-900/50 to-brand-900/80" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p className="text-gold-400 text-sm font-semibold uppercase tracking-widest mb-4">
          Hyderabad's Premier Realty
        </p>
        <h1 className="font-display text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
          Find the Home <br />
          <span className="text-gold-400">You Deserve</span>
        </h1>
        <p className="text-white/75 text-lg md:text-xl mb-10 max-w-xl mx-auto">
          Curated luxury properties across Hyderabad's most sought-after neighbourhoods.
        </p>

        {/* Search box */}
        <div className="bg-white rounded-2xl shadow-2xl p-2 max-w-2xl mx-auto">
          {/* Tabs */}
          <div className="flex gap-1 mb-2 px-1 pt-1">
            {["Buy", "Rent", "Sell"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                  tab === t
                    ? "bg-brand-500 text-white"
                    : "text-gray-500 hover:text-brand-500"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 px-2 pb-1">
            <Search size={18} className="text-gray-400 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search by area, project or landmark…"
              className="flex-1 py-2.5 text-gray-700 placeholder-gray-400 outline-none text-sm"
            />
            <button className="px-6 py-2.5 bg-gold-400 hover:bg-gold-500 text-white font-semibold rounded-xl transition-colors text-sm whitespace-nowrap">
              Search
            </button>
          </div>
        </div>

        {/* Quick filters */}
        <div className="flex flex-wrap justify-center gap-3 mt-6">
          {["Banjara Hills", "Jubilee Hills", "Gachibowli", "HITEC City", "Kukatpally"].map(
            (area) => (
              <span
                key={area}
                className="px-4 py-1.5 rounded-full bg-white/15 text-white text-xs font-medium cursor-pointer hover:bg-white/25 transition-colors backdrop-blur-sm"
              >
                {area}
              </span>
            )
          )}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-white/30 animate-pulse" />
      </div>
    </section>
  );
}
