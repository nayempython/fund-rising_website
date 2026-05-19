import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import PageBanner from "@/components/shared/PageBanner";
import CtaSection from "@/components/home/CtaSection";

const team = [
  { name: "James Carter", role: "Executive Director", initials: "JC", color: "#2C8AEF" },
  { name: "Priya Nair", role: "Head of Programs", initials: "PN", color: "#F56A01" },
  { name: "Michael Osei", role: "Community Liaison", initials: "MO", color: "#59A14F" },
  { name: "Sophia Liu", role: "Finance Manager", initials: "SL", color: "#76B7B2" },
];

const values = [
  {
    emoji: "🤝",
    bg: "#dbeafe",
    title: "Compassion",
    desc: "We lead with empathy, treating every person with dignity and respect regardless of their circumstances.",
  },
  {
    emoji: "🔍",
    bg: "#dcfce7",
    title: "Transparency",
    desc: "We are fully accountable for how we use donor funds, sharing detailed reports on every campaign.",
  },
  {
    emoji: "⚡",
    bg: "#ffedd5",
    title: "Impact",
    desc: "We measure success by real-world outcomes — lives changed, communities strengthened, futures secured.",
  },
  {
    emoji: "🌍",
    bg: "#ede9fe",
    title: "Inclusivity",
    desc: "We believe everyone deserves support. Our programs are designed to reach the most vulnerable people.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16 md:pt-20">
        <PageBanner
          title="About Fundorex"
          subtitle="We are a non-profit organisation committed to building a world where no one is left behind."
          breadcrumbs={["About"]}
        />

        {/* Mission & Vision */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Image placeholder */}
              <div className="rounded-3xl overflow-hidden bg-[#F1F6F7] h-80 flex items-center justify-center">
                <div className="text-center">
                  <span className="text-7xl">🌟</span>
                  <p className="mt-4 text-[#636E7E] font-medium">Since 2004</p>
                </div>
              </div>

              {/* Text */}
              <div>
                <span className="text-[#F56A01] text-sm font-semibold uppercase tracking-wider">
                  Our Story
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#1B2D46] mt-2 mb-4">
                  20+ Years of Creating Change
                </h2>
                <p className="text-[#636E7E] leading-relaxed mb-4">
                  Founded in 2004, Fundorex began as a small community initiative to help
                  underprivileged families in local neighbourhoods. Over two decades, we have
                  grown into a trusted platform that connects generous donors with people who
                  truly need support.
                </p>
                <p className="text-[#636E7E] leading-relaxed mb-6">
                  Today, we operate across multiple impact areas — medical assistance,
                  environmental projects, education funding, and emergency financial relief —
                  with a network of 615+ dedicated volunteers.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { n: "30,000+", l: "Meals Provided" },
                    { n: "1,000+", l: "Families Helped" },
                    { n: "615+", l: "Volunteers" },
                    { n: "10,000+", l: "Smiles Created" },
                  ].map((s) => (
                    <div key={s.l} className="bg-[#F1F6F7] rounded-xl p-4">
                      <p className="text-2xl font-bold text-[#1B2D46]">{s.n}</p>
                      <p className="text-[#636E7E] text-sm">{s.l}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-[#F1F6F7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-[#F56A01] text-sm font-semibold uppercase tracking-wider">What We Stand For</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1B2D46] mt-2">Our Core Values</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((v) => (
                <div key={v.title} className="bg-white rounded-2xl p-6 shadow-sm text-center">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4"
                    style={{ backgroundColor: v.bg }}
                  >
                    {v.emoji}
                  </div>
                  <h3 className="font-bold text-[#1B2D46] mb-2">{v.title}</h3>
                  <p className="text-[#636E7E] text-sm leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-[#F56A01] text-sm font-semibold uppercase tracking-wider">The People</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1B2D46] mt-2">Meet Our Team</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member) => (
                <div key={member.name} className="text-center group">
                  <div
                    className="w-28 h-28 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4 group-hover:scale-105 transition-transform"
                    style={{ backgroundColor: member.color }}
                  >
                    {member.initials}
                  </div>
                  <h3 className="font-bold text-[#1B2D46]">{member.name}</h3>
                  <p className="text-[#636E7E] text-sm mt-1">{member.role}</p>
                  <div className="flex justify-center gap-2 mt-3">
                    {[
                      { label: "in", href: "https://linkedin.com" },
                      { label: "tw", href: "https://twitter.com" },
                    ].map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-7 h-7 rounded-full bg-[#F1F6F7] flex items-center justify-center text-[#636E7E] hover:bg-[#F56A01] hover:text-white transition-colors text-xs font-bold"
                      >
                        {s.label}
                      </a>
                    ))}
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
