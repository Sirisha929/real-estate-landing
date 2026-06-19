import React from "react";
import { ShieldCheck, TrendingUp, Users, Headphones } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Verified Listings",
    desc: "Every property goes through a rigorous legal and quality check before it reaches you.",
  },
  {
    icon: TrendingUp,
    title: "Market Expertise",
    desc: "15+ years of data-backed insights across Hyderabad's luxury and mid-range markets.",
  },
  {
    icon: Users,
    title: "Dedicated Advisors",
    desc: "A personal advisor walks with you from the first search to the final key handover.",
  },
  {
    icon: Headphones,
    title: "After-Sale Support",
    desc: "Our relationship doesn't end at closing. We're here for maintenance, legal, and more.",
  },
];

export default function WhyUs() {
  return (
    <section id="about" className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Left: image */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=700&q=80"
            alt="Luxury home interior"
            className="rounded-2xl object-cover w-full h-[480px] shadow-xl"
          />
          <div className="absolute -bottom-6 -right-6 bg-brand-700 rounded-2xl p-6 shadow-xl hidden md:block">
            <p className="font-display text-4xl font-bold text-gold-400">15+</p>
            <p className="text-white/80 text-sm mt-1">Years of Trust</p>
          </div>
        </div>

        {/* Right: content */}
        <div>
          <p className="text-gold-500 text-sm font-semibold uppercase tracking-widest mb-3">
            Why Lumina
          </p>
          <h2 className="font-display text-4xl font-bold text-gray-900 mb-6">
            A Different Kind of Realty Experience
          </h2>
          <p className="text-gray-600 mb-10 leading-relaxed">
            We don't just list properties — we match people to places where they'll build their lives.
            Our process is personal, our expertise is deep, and our network covers every corner of Hyderabad.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center">
                  <Icon size={20} className="text-brand-500" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-1">{title}</p>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
