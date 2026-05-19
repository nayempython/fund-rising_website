const galleryItems = [
  { label: "Community Outreach", image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&q=80" },
  { label: "Tree Planting Drive", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80" },
  { label: "Food Distribution", image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&q=80" },
  { label: "Medical Camp", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80" },
  { label: "Education Drive", image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80" },
  { label: "Clean Water Project", image: "https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=600&q=80" },
];

import Image from "next/image";

// Duplicate for seamless loop
const items = [...galleryItems, ...galleryItems];

export default function GallerySection() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
        <span className="text-[#F56A01] text-sm font-semibold uppercase tracking-wider">
          Our Work
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-[#1B2D46] mt-2">
          Moments of Impact
        </h2>
      </div>

      {/* Marquee */}
      <div className="relative flex overflow-hidden">
        <div className="flex gap-5 animate-marquee whitespace-nowrap">
          {items.map((item, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-64 h-48 rounded-2xl overflow-hidden relative"
            >
              <Image
                src={item.image}
                alt={item.label}
                fill
                className="object-cover"
                sizes="256px"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
              <span className="absolute bottom-3 left-0 right-0 text-center text-sm font-semibold text-white px-2">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
