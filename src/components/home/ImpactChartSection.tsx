const segments = [
  { label: "Education Aid", pct: 32, color: "#2C8AEF" },
  { label: "Medical Relief", pct: 22, color: "#1E2F48" },
  { label: "Safe Shelter", pct: 18, color: "#F56A01" },
  { label: "Clean Water", pct: 15, color: "#76B7B2" },
  { label: "Community Growth", pct: 13, color: "#59A14F" },
];

function buildConicGradient(segs: typeof segments) {
  let cumulativePct = 0;
  return segs
    .map((seg) => {
      const start = cumulativePct;
      cumulativePct += seg.pct;
      return `${seg.color} ${start}% ${cumulativePct}%`;
    })
    .join(", ");
}

export default function ImpactChartSection() {
  const gradient = buildConicGradient(segments);

  return (
    <section className="py-20 bg-[#F1F6F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text side */}
          <div>
            <span className="text-[#F56A01] text-sm font-semibold uppercase tracking-wider">
              Transparency
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1B2D46] mt-2 mb-4">
              How We Allocate Your Funds
            </h2>
            <p className="text-[#636E7E] mb-8 leading-relaxed">
              We believe in full transparency. Every dollar donated is carefully allocated across our key impact areas to maximize positive change for communities in need.
            </p>

            {/* Legend */}
            <div className="space-y-3">
              {segments.map((seg) => (
                <div key={seg.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: seg.color }}
                    />
                    <span className="text-[#252C38] text-sm font-medium">{seg.label}</span>
                  </div>
                  <span className="text-[#1B2D46] font-bold text-sm">{seg.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Chart side */}
          <div className="flex items-center justify-center">
            <div className="relative w-64 h-64">
              {/* Donut */}
              <div
                className="w-full h-full rounded-full"
                style={{
                  background: `conic-gradient(${gradient})`,
                }}
              />
              {/* Hole */}
              <div className="absolute inset-8 bg-[#F1F6F7] rounded-full flex flex-col items-center justify-center">
                <p className="text-2xl font-bold text-[#1B2D46]">100%</p>
                <p className="text-xs text-[#636E7E] text-center font-medium">
                  Allocated
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
