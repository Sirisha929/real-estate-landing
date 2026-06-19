import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = () => {
    if (!form.name || !form.phone) return;
    setSent(true);
  };

  return (
    <section id="contact" className="py-20 px-6 bg-gray-50">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <p className="text-gold-500 text-sm font-semibold uppercase tracking-widest mb-3">
          Get In Touch
        </p>
        <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
          Ready to Find Your Home?
        </h2>
        <p className="text-gray-500">
          Leave your details and one of our advisors will reach out within 24 hours.
        </p>
      </div>

      {sent ? (
        <div className="max-w-md mx-auto text-center bg-white rounded-2xl p-10 shadow-md">
          <div className="text-4xl mb-4">🏡</div>
          <h3 className="font-display text-2xl font-bold text-gray-900 mb-2">
            We'll be in touch!
          </h3>
          <p className="text-gray-500 text-sm">
            Expect a call from our team within 24 hours.
          </p>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Aarav Mehta"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-500 transition-colors"
              />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="aarav@email.com"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-500 transition-colors"
            />
          </div>
          <div className="mb-6">
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">
              Message
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={4}
              placeholder="I'm looking for a 3BHK in Jubilee Hills…"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-500 transition-colors resize-none"
            />
          </div>
          <button
            onClick={handleSubmit}
            className="w-full py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-xl transition-colors"
          >
            Send Enquiry
          </button>
        </div>
      )}
    </section>
  );
}
