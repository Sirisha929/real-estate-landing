import React from "react";
import { ArrowRight } from "lucide-react";
import PropertyCard from "../ui/PropertyCard";
import { properties } from "../../data/properties";

export default function FeaturedProperties() {
  return (
    <section id="buy" className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-gold-500 text-sm font-semibold uppercase tracking-widest mb-2">
              Handpicked For You
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900">
              Featured Properties
            </h2>
          </div>
          <a
            href="#buy"
            className="flex items-center gap-2 text-brand-600 font-semibold hover:text-brand-700 transition-colors self-start md:self-auto"
          >
            View all listings <ArrowRight size={16} />
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {properties.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
