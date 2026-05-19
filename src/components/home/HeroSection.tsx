import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative bg-[#F8FAFC] overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-20 left-0 w-80 h-80 rounded-full bg-primary/8 -translate-x-1/2" />
      <div className="absolute bottom-20 right-0 w-96 h-96 rounded-full bg-[#2C8AEF]/8 translate-x-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* ── Left: Text ── */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/25 rounded-full px-4 py-1.5 mb-6 text-sm font-semibold text-primary">
              <span className="w-2 h-2 rounded-full bg-primary" />
              Non-Profit Fundraising Platform
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy leading-tight mb-6">
              Together We<br />
              Create{" "}
              <span className="text-primary">Change</span>
            </h1>

            {/* Description */}
            <p className="text-muted text-base sm:text-lg leading-relaxed mb-10 max-w-lg">
              Charity is the true reflection of humanity that connects people
              through compassion and kindness by helping those in need. Every
              act of giving spreads hope and inspires others to do the same.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href="/donations"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-primary hover:bg-orange-600 text-white font-semibold rounded-full transition-colors text-sm"
              >
                Donate Now
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                  <path
                    fillRule="evenodd"
                    d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
              <a
                href="/donations"
                className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-navy/20 hover:border-navy text-navy font-semibold rounded-full transition-colors text-sm"
              >
                View Campaigns
              </a>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[
                  { bg: "#F56A01", label: "A" },
                  { bg: "#2C8AEF", label: "B" },
                  { bg: "#59A14F", label: "C" },
                  { bg: "#76B7B2", label: "D" },
                ].map(({ bg, label }) => (
                  <div
                    key={label}
                    className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold shadow-sm"
                    style={{ backgroundColor: bg }}
                  >
                    {label}
                  </div>
                ))}
              </div>
              <div>
                <p className="font-semibold text-navy text-sm">10,000+ People Smile</p>
                <p className="text-muted text-xs">Because of Your Kindness</p>
              </div>
            </div>
          </div>

          {/* ── Right: Image ── */}
          <div className="relative">
            {/* Decorative ring */}
            <div className="absolute -inset-4 rounded-3xl bg-primary/6 -z-10" />

            <div className="relative h-115 sm:h-130 lg:h-145 rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=900&q=80"
                alt="Volunteers helping the community"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Subtle overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent" />

              {/* Floating stat — bottom left */}
              <div className="absolute bottom-6 left-6 bg-white rounded-2xl px-5 py-4 shadow-xl">
                <p className="text-muted text-xs mb-0.5">Total Raised</p>
                <p className="text-2xl font-bold text-navy">$2.5M+</p>
                <p className="text-xs font-semibold text-[#59A14F] mt-1">↑ 28% this month</p>
              </div>

              {/* Floating stat — top right */}
              <div className="absolute top-6 right-6 bg-white rounded-2xl px-5 py-4 shadow-xl">
                <p className="text-muted text-xs mb-0.5">Active Donors</p>
                <p className="text-2xl font-bold text-navy">15K+</p>
                <p className="text-xs font-semibold text-[#2C8AEF] mt-1">Worldwide</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave into white */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80L1440 80L1440 40C1200 0 960 80 720 40C480 0 240 80 0 40L0 80Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
