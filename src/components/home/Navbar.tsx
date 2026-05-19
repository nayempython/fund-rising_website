const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Community", href: "/community" },
  { label: "FAQ", href: "/faq" },
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-[#1B2D46]">
              fund<span className="text-[#F56A01]">orex</span>
            </span>
          </a>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[#252C38] font-medium text-sm hover:text-[#F56A01] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center gap-3">
            <a
              href="/login"
              className="hidden md:inline-flex items-center px-5 py-2 rounded-full border-2 border-[#1B2D46] text-[#1B2D46] text-sm font-semibold hover:bg-[#1B2D46] hover:text-white transition-colors"
            >
              Log in
            </a>
            <a
              href="/donations"
              className="inline-flex items-center px-5 py-2 rounded-full bg-[#F56A01] text-white text-sm font-semibold hover:bg-orange-600 transition-colors"
            >
              Campaign
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
