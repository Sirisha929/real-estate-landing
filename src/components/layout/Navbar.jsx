import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { useScrolled } from "../../hooks/useScrolled";

const navLinks = ["Buy", "Rent", "Sell", "About", "Contact"];

export default function Navbar() {
  const scrolled = useScrolled(60);
  const [open, setOpen] = useState(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2">
          <span
            className={`font-display text-2xl font-bold tracking-tight ${
              scrolled ? "text-brand-700" : "text-white"
            }`}
          >
            Lumina
          </span>
          <span className="text-gold-400 font-display text-2xl font-bold">Realty</span>
        </a>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className={`text-sm font-medium transition-colors hover:text-gold-400 ${
                scrolled ? "text-gray-700" : "text-white/90"
              }`}
            >
              {link}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-4 px-5 py-2 bg-gold-400 hover:bg-gold-500 text-white text-sm font-semibold rounded-full transition-colors"
          >
            List Property
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className={`md:hidden ${scrolled ? "text-gray-700" : "text-white"}`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 pb-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-gray-700 font-medium py-2 border-b border-gray-100"
              onClick={() => setOpen(false)}
            >
              {link}
            </a>
          ))}
          <a
            href="#contact"
            className="mt-2 text-center px-5 py-2 bg-gold-400 text-white font-semibold rounded-full"
            onClick={() => setOpen(false)}
          >
            List Property
          </a>
        </div>
      )}
    </header>
  );
}
