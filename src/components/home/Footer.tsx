const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Donations", href: "/donations" },
  { label: "Events", href: "/events" },
  { label: "Community", href: "/community" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const recentPosts = [
  { date: "20 April, 2026", title: "Digital Giving: How Technology is Transforming Donations" },
  { date: "06 April, 2026", title: "One-Time vs. Monthly Donations: Which Is Better?" },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#001026" }} className="text-white">
      {/* Main */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand */}
          <div>
            <a href="/" className="inline-block mb-4">
              <span className="text-2xl font-bold text-white">
                fund<span className="text-[#F56A01]">orex</span>
              </span>
            </a>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              We are a non-profit organisation working towards supporting
              underprivileged children reach their full potential — physical,
              mental, and emotional.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3">
              {[
                { label: "Facebook", href: "https://facebook.com", path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
                { label: "Twitter", href: "https://twitter.com", path: "M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" },
                { label: "Instagram", href: "https://instagram.com", path: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z M17.5 6.5h.01 M7.55 3.27A9 9 0 0 0 3 12a9 9 0 0 0 9 9 9 9 0 0 0 9-9 9 9 0 0 0-9-9 9 9 0 0 0-4.45 1.27" },
                { label: "LinkedIn", href: "https://linkedin.com", path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z M2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#F56A01] flex items-center justify-center transition-colors"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="font-bold text-base mb-5 text-white">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-[#F56A01] transition-colors flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#F56A01] inline-block" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Recent Posts */}
          <div>
            <h3 className="font-bold text-base mb-5 text-white">Recent Posts</h3>
            <div className="space-y-5">
              {recentPosts.map((post) => (
                <div key={post.title} className="flex gap-3">
                  <div className="w-14 h-14 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 text-xl">
                    📰
                  </div>
                  <div>
                    <p className="text-white/50 text-xs mb-1">{post.date}</p>
                    <a
                      href="/community"
                      className="text-white/80 text-xs leading-snug hover:text-[#F56A01] transition-colors line-clamp-2"
                    >
                      {post.title}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Col 4: Contact + Newsletter */}
          <div>
            <h3 className="font-bold text-base mb-5 text-white">Get In Touch</h3>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-white/60 text-sm">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4 flex-shrink-0">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                info@fundorex.com
              </div>
              <div className="flex items-center gap-3 text-white/60 text-sm">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4 flex-shrink-0">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.39a2 2 0 0 1 1.99-2.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6.29 6.29l.94-.94a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                01875484888
              </div>
            </div>

            {/* Newsletter */}
            <p className="text-white/60 text-xs mb-3">Subscribe to our newsletter</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-white/10 border border-white/20 rounded-l-full px-4 py-2.5 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#F56A01]"
              />
              <button className="px-4 py-2.5 bg-[#F56A01] hover:bg-orange-600 rounded-r-full transition-colors">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/50 text-sm">
            &copy; 2026 All rights reserved by{" "}
            <span className="text-[#F56A01]">Fundorex</span>
          </p>
          <div className="flex gap-5">
            {[
              { label: "Privacy Policy", href: "/contact" },
              { label: "Terms & Conditions", href: "/contact" },
            ].map((t) => (
              <a key={t.label} href={t.href} className="text-white/50 text-xs hover:text-white/80 transition-colors">
                {t.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
