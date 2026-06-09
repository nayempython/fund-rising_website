interface PageBannerProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: string[];
}

export default function PageBanner({ title, subtitle, breadcrumbs = [] }: PageBannerProps) {
  return (
    <section
      className="relative py-20 text-white overflow-hidden pt-28 pb-20"
      style={{ background: "linear-gradient(135deg, #1B2D46 0%, #0d1e30 100%)" }}
    >
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 50%, #F56A01 0%, transparent 50%)",
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {breadcrumbs.length > 0 && (
          <div className="flex items-center justify-center gap-2 text-white/60 text-sm mb-4">
            <a href="/" className="hover:text-white transition-colors">Home</a>
            {breadcrumbs.map((crumb) => (
              <span key={crumb} className="flex items-center gap-2">
                <span>/</span>
                <span className="text-[#F56A01]">{crumb}</span>
              </span>
            ))}
          </div>
        )}
        <h1 className="text-4xl md:text-5xl font-bold mb-3">{title}</h1>
        {subtitle && (
          <p className="text-white/70 max-w-xl mx-auto text-base leading-relaxed">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
