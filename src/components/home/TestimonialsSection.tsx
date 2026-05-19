const testimonials = [
  {
    quote:
      "Seeing so many people come together to support causes is inspiring. This platform brings out the best in humanity and encourages more people to give.",
    name: "Sarah Johnson",
    role: "Community Member",
    initials: "SJ",
    color: "#2C8AEF",
  },
  {
    quote:
      "The donations I received helped cover my medical expenses during a very difficult time. I cannot express how much this support meant to me and my family.",
    name: "Michael Chen",
    role: "Medical Aid Recipient",
    initials: "MC",
    color: "#F56A01",
  },
  {
    quote:
      "We've used this platform for multiple campaigns, and each time it has delivered excellent results. Highly recommended for nonprofits.",
    name: "Amanda Rodriguez",
    role: "Nonprofit Manager",
    initials: "AR",
    color: "#59A14F",
  },
  {
    quote:
      "Thanks to the generosity of donors, our campaign exceeded its goal. This platform made it easy to reach people and create real impact.",
    name: "David Kim",
    role: "Campaign Organizer",
    initials: "DK",
    color: "#76B7B2",
  },
  {
    quote:
      "I was hesitant at first, but the process was smooth and secure. It felt great to contribute to a meaningful cause without any complications.",
    name: "Emily Watson",
    role: "First-Time Donor",
    initials: "EW",
    color: "#1E2F48",
  },
  {
    quote:
      "Being part of this initiative has been incredibly rewarding. The donations we receive directly impact families in need and help build stronger communities.",
    name: "James Okafor",
    role: "NGO Volunteer",
    initials: "JO",
    color: "#F56A01",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-[#F1F6F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-[#F56A01] text-sm font-semibold uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1B2D46] mt-2">
            What People Say
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    viewBox="0 0 20 20"
                    fill="#FFB21A"
                    className="w-4 h-4"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-[#636E7E] text-sm leading-relaxed flex-1 mb-5">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                  style={{ backgroundColor: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-[#1B2D46] text-sm">{t.name}</p>
                  <p className="text-[#636E7E] text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
