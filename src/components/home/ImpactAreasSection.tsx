const areas = [
  {
    emoji: "🏥",
    color: "#2C8AEF",
    bg: "#EFF6FF",
    title: "Medical",
    description:
      "Support urgent medical care, surgeries, and hospital expenses for those who cannot afford treatment, helping save lives and improve health outcomes.",
  },
  {
    emoji: "🌿",
    color: "#59A14F",
    bg: "#F0FDF4",
    title: "Environment",
    description:
      "Contribute to environmental protection through tree planting, clean water projects, and initiatives that reduce pollution and promote sustainability.",
  },
  {
    emoji: "💼",
    color: "#F56A01",
    bg: "#FFF7ED",
    title: "Financial Emergency",
    description:
      "Help individuals and families facing sudden financial crises like job loss or accidents by providing quick support to regain stability.",
  },
];

export default function ImpactAreasSection() {
  return (
    <section className="py-20 bg-[#F1F6F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-[#F56A01] text-sm font-semibold uppercase tracking-wider">
            What We Do
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1B2D46] mt-2">
            Our Impact Areas
          </h2>
          <p className="text-[#636E7E] mt-3 max-w-xl mx-auto">
            We focus our efforts where they matter most — across health, environment, and emergency financial support.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {areas.map((area) => (
            <div
              key={area.title}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-5"
                style={{ backgroundColor: area.bg }}
              >
                {area.emoji}
              </div>
              <h3 className="text-xl font-bold text-[#1B2D46] mb-3">{area.title}</h3>
              <p className="text-[#636E7E] text-sm leading-relaxed mb-5">{area.description}</p>
              <a
                href="/donations"
                className="inline-flex items-center gap-1 text-sm font-semibold transition-colors"
                style={{ color: area.color }}
              >
                Read More
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                  <path
                    fillRule="evenodd"
                    d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
