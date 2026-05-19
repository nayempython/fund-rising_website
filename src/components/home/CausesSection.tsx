import Image from "next/image";

const causes = [
  {
    slug: "send-girl-school",
    tag: "Education",
    tagColor: "#2C8AEF",
    image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=800&q=80&fit=crop",
    title: "Send a Girl to School for One Full Year",
    raised: 300,
    goal: 391999,
    donations: 5,
  },
  {
    slug: "rescue-animals",
    tag: "Animal Care",
    tagColor: "#59A14F",
    image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=800&q=80&fit=crop",
    title: "Help Rescue Animals Get Emergency Medical Care",
    raised: 0,
    goal: 292000,
    donations: 0,
  },
  {
    slug: "warm-meal-child",
    tag: "Food Aid",
    tagColor: "#F56A01",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80&fit=crop",
    title: "Provide a Warm Meal for a Child in Need",
    raised: 2000,
    goal: 192000,
    donations: 1,
  },
];

function formatAmount(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

export default function CausesSection() {
  return (
    <section id="causes" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-[#F56A01] text-sm font-semibold uppercase tracking-wider">
            Recent Causes
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1B2D46] mt-2">
            Our Active Campaigns
          </h2>
          <p className="text-[#636E7E] mt-3 max-w-xl mx-auto">
            Every donation, no matter how small, creates a ripple of change that touches lives far and wide.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {causes.map((cause) => {
            const pct = cause.goal > 0 ? Math.min((cause.raised / cause.goal) * 100, 100) : 0;
            const url = `/donate?campaign=${cause.slug}&title=${encodeURIComponent(cause.title)}`;
            return (
              <div
                key={cause.slug}
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
              >
                {/* Thumbnail */}
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={cause.image}
                    alt={cause.title}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <span
                    className="absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full text-white"
                    style={{ backgroundColor: cause.tagColor }}
                  >
                    {cause.tag}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  {/* Title */}
                  <h3 className="text-[#1B2D46] font-bold text-base mb-4 leading-snug flex-1">
                    {cause.title}
                  </h3>

                  {/* Progress */}
                  <div className="mb-3">
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div
                        className="h-2 rounded-full transition-all"
                        style={{ width: `${pct}%`, backgroundColor: cause.tagColor }}
                      />
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex justify-between text-sm mb-5">
                    <div>
                      <p className="text-[#636E7E] text-xs">Raised</p>
                      <p className="font-bold text-[#1B2D46]">{formatAmount(cause.raised)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[#636E7E] text-xs">Goal</p>
                      <p className="font-bold text-[#1B2D46]">{formatAmount(cause.goal)}</p>
                    </div>
                  </div>

                  {/* Footer row */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-[#636E7E] text-xs">{cause.donations} donations</span>
                    <a
                      href={url}
                      className="px-5 py-2 bg-[#F56A01] text-white text-xs font-semibold rounded-full hover:bg-orange-600 transition-colors"
                    >
                      Donate Now
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <a
            href="/donations"
            className="inline-flex items-center gap-2 px-7 py-3 border-2 border-[#1B2D46] text-[#1B2D46] font-semibold rounded-full hover:bg-[#1B2D46] hover:text-white transition-colors text-sm"
          >
            View All Campaigns
          </a>
        </div>
      </div>
    </section>
  );
}
