import React from "react";

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-white/70 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <p className="font-display text-2xl font-bold text-white mb-2">
            Lumina <span className="text-gold-400">Realty</span>
          </p>
          <p className="text-sm leading-relaxed max-w-xs">
            Hyderabad's most trusted luxury real estate partner since 2009. Finding you the home you deserve.
          </p>
        </div>
        <div>
          <p className="text-white font-semibold mb-3">Quick Links</p>
          <ul className="space-y-2 text-sm">
            {["Buy", "Rent", "Sell", "About", "Contact"].map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="hover:text-gold-400 transition-colors">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-white font-semibold mb-3">Contact</p>
          <ul className="space-y-2 text-sm">
            <li>📍 Banjara Hills, Hyderabad</li>
            <li>📞 +91 98765 43210</li>
            <li>✉️ hello@luminarealty.in</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/10 text-xs text-center">
        © {new Date().getFullYear()} Lumina Realty. All rights reserved.
      </div>
    </footer>
  );
}
