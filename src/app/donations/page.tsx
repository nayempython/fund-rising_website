"use client";

import { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import PageBanner from "@/components/shared/PageBanner";

const campaigns = [
  {
    slug: "send-girl-school",
    tag: "Education",
    tagColor: "#2C8AEF",
    image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=800&q=80&fit=crop",
    title: "Send a Girl to School for One Full Year",
    raised: 300, goal: 391999, donations: 5,
  },
  {
    slug: "rescue-animals",
    tag: "Animal Care",
    tagColor: "#59A14F",
    image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=800&q=80&fit=crop",
    title: "Help Rescue Animals Get Emergency Medical Care",
    raised: 0, goal: 292000, donations: 0,
  },
  {
    slug: "warm-meal-child",
    tag: "Food Aid",
    tagColor: "#F56A01",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80&fit=crop",
    title: "Provide a Warm Meal for a Child in Need",
    raised: 2000, goal: 192000, donations: 1,
  },
  {
    slug: "life-saving-surgery",
    tag: "Medical",
    tagColor: "#ef4444",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80&fit=crop",
    title: "Fund Life-Saving Surgery for Children",
    raised: 15000, goal: 80000, donations: 42,
  },
  {
    slug: "plant-trees",
    tag: "Environment",
    tagColor: "#59A14F",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80&fit=crop",
    title: "Plant 10,000 Trees Across Urban Communities",
    raised: 8500, goal: 25000, donations: 67,
  },
  {
    slug: "safe-shelters",
    tag: "Shelter",
    tagColor: "#76B7B2",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80&fit=crop",
    title: "Build Safe Shelters for Displaced Families",
    raised: 32000, goal: 120000, donations: 128,
  },
];

const FILTERS = ["All", "Education", "Medical", "Environment", "Food Aid", "Animal Care", "Shelter"];

function fmt(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

export default function DonationsPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visible =
    activeFilter === "All"
      ? campaigns
      : campaigns.filter((c) => c.tag === activeFilter);

  return (
    <>
      <Navbar />
      <main className="pt-16 md:pt-20">
        <PageBanner
          title="All Campaigns"
          subtitle="Browse every active campaign and choose a cause that moves you."
          breadcrumbs={["Donations"]}
        />

        {/* Filter bar */}
        <section className="bg-[#F1F6F7] border-b border-gray-200 sticky top-16 md:top-20 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex gap-3 overflow-x-auto">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  activeFilter === f
                    ? "bg-[#F56A01] text-white"
                    : "bg-white text-[#636E7E] hover:text-[#F56A01] border border-gray-200"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {visible.length === 0 ? (
              <div className="text-center py-20 text-[#636E7E]">
                <p className="text-4xl mb-4">🔍</p>
                <p className="font-semibold text-lg text-[#1B2D46]">No campaigns found</p>
                <p className="text-sm mt-1">Try selecting a different category.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {visible.map((c) => {
                  const pct = c.goal > 0 ? Math.min((c.raised / c.goal) * 100, 100) : 0;
                  const donateUrl = `/donate?campaign=${c.slug}&title=${encodeURIComponent(c.title)}`;
                  return (
                    <div
                      key={c.slug}
                      className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
                    >
                      {/* Thumbnail */}
                      <div className="relative h-48 w-full overflow-hidden">
                        <Image
                          src={c.image}
                          alt={c.title}
                          fill
                          className="object-cover transition-transform duration-500 hover:scale-105"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                        {/* Tag overlay */}
                        <span
                          className="absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full"
                          style={{ backgroundColor: c.tagColor, color: "#fff" }}
                        >
                          {c.tag}
                        </span>
                      </div>

                      <div className="p-6 flex flex-col flex-1">
                        <h3 className="text-[#1B2D46] font-bold text-base leading-snug mb-4 flex-1">{c.title}</h3>

                        <div className="mb-3">
                          <div className="flex justify-between text-xs text-[#636E7E] mb-1">
                            <span>{pct.toFixed(1)}% raised</span>
                            <span>{c.donations} donors</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-2">
                            <div
                              className="h-2 rounded-full transition-all"
                              style={{ width: `${pct}%`, backgroundColor: c.tagColor }}
                            />
                          </div>
                        </div>

                        <div className="flex justify-between text-sm mb-5">
                          <div>
                            <p className="text-[#636E7E] text-xs">Raised</p>
                            <p className="font-bold text-[#1B2D46]">{fmt(c.raised)}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-[#636E7E] text-xs">Goal</p>
                            <p className="font-bold text-[#1B2D46]">{fmt(c.goal)}</p>
                          </div>
                        </div>

                        <a
                          href={donateUrl}
                          className="w-full flex items-center justify-center px-5 py-2.5 bg-[#F56A01] hover:bg-orange-600 text-white text-sm font-semibold rounded-full transition-colors"
                        >
                          Donate Now
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
