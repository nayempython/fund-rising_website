export default function CtaSection() {
  return (
    <section
      className="py-20 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #1B2D46 0%, #0d1e30 100%)" }}
    >
      {/* Decorative circles */}
      <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full opacity-10 bg-[#F56A01]" />
      <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full opacity-10 bg-[#2C8AEF]" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-[#F56A01] text-sm font-semibold uppercase tracking-wider">
          Take Action
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-4 leading-tight">
          Join hands with us to bring hope
          <br />
          <span className="text-[#F56A01]">where it&apos;s needed most.</span>
        </h2>
        <p className="text-white/70 max-w-xl mx-auto mb-10 text-base leading-relaxed">
          Whether you donate, volunteer, or spread the word — every action counts.
          Together we can create lasting change in communities around the world.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="/contact"
            className="px-8 py-3.5 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-[#1B2D46] transition-colors text-sm"
          >
            Become A Volunteer
          </a>
          <a
            href="/donations"
            className="px-8 py-3.5 bg-[#F56A01] hover:bg-orange-600 text-white font-semibold rounded-full transition-colors text-sm"
          >
            Donate Now
          </a>
        </div>
      </div>
    </section>
  );
}
