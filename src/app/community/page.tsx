import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import PageBanner from "@/components/shared/PageBanner";
import CtaSection from "@/components/home/CtaSection";

const highlights = [
  { emoji: "🤝", title: "15,000+ Members", desc: "A growing network of volunteers, donors, and advocates worldwide." },
  { emoji: "🌍", title: "30+ Countries", desc: "Our community spans the globe, united by a common goal to help others." },
  { emoji: "💬", title: "Active Forums", desc: "Share stories, exchange ideas, and collaborate on impactful initiatives." },
  { emoji: "🏅", title: "Recognition Program", desc: "We celebrate top contributors with monthly awards and spotlights." },
];

const stories = [
  {
    initials: "RA",
    color: "#F56A01",
    name: "Rachel Adams",
    role: "Volunteer, Lagos",
    story:
      "After joining Fundorex's community, I found a purpose I never knew I was looking for. We organized a food drive that fed over 200 families in a single weekend. The team spirit here is unmatched.",
  },
  {
    initials: "TK",
    color: "#2C8AEF",
    name: "Tariq Khan",
    role: "Donor & Advocate, Karachi",
    story:
      "I started with a small monthly donation and quickly got pulled into the community forums. Now I help coordinate campaigns in my city. This platform turned giving into a movement for me.",
  },
  {
    initials: "ML",
    color: "#59A14F",
    name: "Marie Laurent",
    role: "NGO Partner, Paris",
    story:
      "Partnering with Fundorex gave our local NGO access to a global donor base. We raised three times our goal on our first campaign. The community's generosity is genuinely overwhelming.",
  },
];

const ways = [
  { emoji: "💰", title: "Donate", desc: "Make a one-time or recurring donation to any active campaign.", href: "/donations" },
  { emoji: "🙋", title: "Volunteer", desc: "Offer your time and skills to support on-ground initiatives.", href: "/contact" },
  { emoji: "📢", title: "Advocate", desc: "Spread the word on social media and bring more donors in.", href: "/contact" },
  { emoji: "🤜", title: "Partner", desc: "Connect your NGO or business to amplify collective impact.", href: "/contact" },
];

export default function CommunityPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16 md:pt-20">
        <PageBanner
          title="Our Community"
          subtitle="Thousands of compassionate individuals coming together to create lasting change."
          breadcrumbs={["Community"]}
        />

        {/* Highlights */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-[#F56A01] text-sm font-semibold uppercase tracking-wider">By the Numbers</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1B2D46] mt-2">A Community That Cares</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {highlights.map((h) => (
                <div key={h.title} className="bg-[#F1F6F7] rounded-2xl p-6 text-center">
                  <div className="text-4xl mb-3">{h.emoji}</div>
                  <h3 className="font-bold text-[#1B2D46] text-lg mb-2">{h.title}</h3>
                  <p className="text-[#636E7E] text-sm leading-relaxed">{h.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ways to Participate */}
        <section className="py-20 bg-[#F1F6F7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-[#F56A01] text-sm font-semibold uppercase tracking-wider">Get Involved</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1B2D46] mt-2">Ways to Participate</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {ways.map((w) => (
                <div key={w.title} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-3xl mb-4">{w.emoji}</div>
                  <h3 className="font-bold text-[#1B2D46] mb-2">{w.title}</h3>
                  <p className="text-[#636E7E] text-sm leading-relaxed mb-4">{w.desc}</p>
                  <a href={w.href} className="text-sm font-semibold text-[#F56A01] hover:underline">
                    Learn More →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Community Stories */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-[#F56A01] text-sm font-semibold uppercase tracking-wider">Stories</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1B2D46] mt-2">Community Voices</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {stories.map((s) => (
                <div key={s.name} className="bg-[#F1F6F7] rounded-2xl p-6">
                  <p className="text-[#636E7E] text-sm leading-relaxed mb-6 italic">
                    &ldquo;{s.story}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 border-t border-gray-200 pt-4">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold"
                      style={{ backgroundColor: s.color }}
                    >
                      {s.initials}
                    </div>
                    <div>
                      <p className="font-semibold text-[#1B2D46] text-sm">{s.name}</p>
                      <p className="text-[#636E7E] text-xs">{s.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
