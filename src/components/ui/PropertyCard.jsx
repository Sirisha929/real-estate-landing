import React from "react";
import { Bed, Bath, Maximize2 } from "lucide-react";

export default function PropertyCard({ property }) {
  const { title, location, price, beds, baths, sqft, tag, image } = property;

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
      {/* Image */}
      <div className="relative overflow-hidden h-56">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {tag && (
          <span
            className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold text-white ${
              tag === "Featured"
                ? "bg-brand-500"
                : tag === "New"
                ? "bg-emerald-500"
                : "bg-red-500"
            }`}
          >
            {tag}
          </span>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Details */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-display text-lg font-semibold text-gray-900">{title}</h3>
          <p className="text-brand-600 font-bold text-lg ml-2 whitespace-nowrap">{price}</p>
        </div>
        <p className="text-gray-500 text-sm mb-4">📍 {location}</p>

        {/* Specs */}
        <div className="flex items-center gap-4 text-sm text-gray-600 border-t border-gray-100 pt-4">
          <span className="flex items-center gap-1.5">
            <Bed size={15} className="text-brand-500" /> {beds} Beds
          </span>
          <span className="flex items-center gap-1.5">
            <Bath size={15} className="text-brand-500" /> {baths} Baths
          </span>
          <span className="flex items-center gap-1.5">
            <Maximize2 size={15} className="text-brand-500" /> {sqft} sqft
          </span>
        </div>
      </div>
    </div>
  );
}
