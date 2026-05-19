"use client";

import { useState } from "react";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import PageBanner from "@/components/shared/PageBanner";

const contactInfo = [
  {
    emoji: "📧",
    bg: "#dbeafe",
    label: "Email Us",
    value: "info@fundorex.com",
    sub: "We reply within 24 hours",
  },
  {
    emoji: "📞",
    bg: "#dcfce7",
    label: "Call Us",
    value: "01875484888",
    sub: "Mon–Fri, 9 AM – 6 PM",
  },
  {
    emoji: "📍",
    bg: "#ffedd5",
    label: "Visit Us",
    value: "123 Charity Lane, New York",
    sub: "USA, NY 10001",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <Navbar />
      <main className="pt-16 md:pt-20">
        <PageBanner
          title="Contact Us"
          subtitle="Have a question or want to get involved? We'd love to hear from you."
          breadcrumbs={["Contact"]}
        />

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Info cards */}
            <div className="grid sm:grid-cols-3 gap-6 mb-16">
              {contactInfo.map((info) => (
                <div
                  key={info.label}
                  className="bg-[#F1F6F7] rounded-2xl p-6 text-center flex flex-col items-center"
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-4"
                    style={{ backgroundColor: info.bg }}
                  >
                    {info.emoji}
                  </div>
                  <p className="text-[#636E7E] text-xs font-semibold uppercase tracking-wider mb-1">
                    {info.label}
                  </p>
                  <p className="font-bold text-[#1B2D46]">{info.value}</p>
                  <p className="text-[#636E7E] text-xs mt-1">{info.sub}</p>
                </div>
              ))}
            </div>

            {/* Form + Map */}
            <div className="grid md:grid-cols-2 gap-12">
              {/* Form */}
              <div>
                <h2 className="text-2xl font-bold text-[#1B2D46] mb-6">Send Us a Message</h2>

                {sent ? (
                  <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                    <p className="text-4xl mb-3">✅</p>
                    <h3 className="font-bold text-[#1B2D46] text-lg mb-2">Message Sent!</h3>
                    <p className="text-[#636E7E] text-sm">
                      Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-[#1B2D46] mb-1">Full Name</label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="John Doe"
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#F56A01] focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#1B2D46] mb-1">Email</label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@example.com"
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#F56A01] focus:border-transparent"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1B2D46] mb-1">Subject</label>
                      <input
                        type="text"
                        required
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        placeholder="How can we help?"
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#F56A01] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1B2D46] mb-1">Message</label>
                      <textarea
                        rows={5}
                        required
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Write your message here..."
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#F56A01] focus:border-transparent resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 bg-[#F56A01] hover:bg-orange-600 text-white font-semibold rounded-full transition-colors text-sm"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>

              {/* Map placeholder */}
              <div>
                <h2 className="text-2xl font-bold text-[#1B2D46] mb-6">Find Us</h2>
                <div className="bg-[#F1F6F7] rounded-2xl h-80 flex flex-col items-center justify-center text-center p-8">
                  <span className="text-5xl mb-4">🗺️</span>
                  <p className="font-semibold text-[#1B2D46] mb-1">123 Charity Lane</p>
                  <p className="text-[#636E7E] text-sm">New York, NY 10001, USA</p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex px-5 py-2 bg-[#1B2D46] hover:bg-[#F56A01] text-white text-sm font-semibold rounded-full transition-colors"
                  >
                    Open in Google Maps
                  </a>
                </div>

                {/* Social */}
                <div className="mt-8">
                  <p className="text-sm font-semibold text-[#1B2D46] mb-4">Follow Us</p>
                  <div className="flex gap-3">
                    {[
                      { label: "Facebook", href: "https://facebook.com" },
                      { label: "Twitter", href: "https://twitter.com" },
                      { label: "Instagram", href: "https://instagram.com" },
                      { label: "LinkedIn", href: "https://linkedin.com" },
                    ].map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-[#F1F6F7] hover:bg-[#F56A01] hover:text-white text-[#636E7E] text-xs font-semibold rounded-full transition-colors"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
