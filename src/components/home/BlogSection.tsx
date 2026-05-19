import Image from "next/image";

const posts = [
  {
    slug: "digital-giving",
    date: "20 April, 2026",
    tag: "Technology",
    tagColor: "#2C8AEF",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80",
    title: "Digital Giving: How Technology is Transforming the Way We Donate",
    excerpt:
      "Discover how digital platforms, mobile apps, and social media are revolutionizing charitable giving and making it easier than ever to support causes you care about.",
  },
  {
    slug: "power-of-small-donations",
    date: "20 April, 2026",
    tag: "Impact",
    tagColor: "#59A14F",
    image: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800&q=80",
    title: "The Power of Small Donations: How Every Contribution Makes a Big Impact",
    excerpt:
      "Even the smallest donations can create ripple effects of change. Learn how micro-donations are collectively making a significant difference in communities worldwide.",
  },
  {
    slug: "one-time-vs-monthly",
    date: "06 April, 2026",
    tag: "Guide",
    tagColor: "#F56A01",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
    title: "One-Time vs. Monthly Donations: Which Is Better for Nonprofits?",
    excerpt:
      "Explore the benefits and drawbacks of one-time versus recurring donations and understand which giving model best supports nonprofit sustainability.",
  },
];

export default function BlogSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-[#F56A01] text-sm font-semibold uppercase tracking-wider">
            Latest Articles
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1B2D46] mt-2">
            From Our Blog
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article
              key={post.title}
              className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              {/* Thumbnail */}
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              <div className="p-6 flex flex-col flex-1">
                {/* Meta */}
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className="text-xs font-semibold px-3 py-1 rounded-full"
                    style={{ backgroundColor: post.tagColor + "1A", color: post.tagColor }}
                  >
                    {post.tag}
                  </span>
                  <span className="text-[#636E7E] text-xs">{post.date}</span>
                </div>

                {/* Title */}
                <h3 className="text-[#1B2D46] font-bold text-base leading-snug mb-3 flex-1">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-[#636E7E] text-sm leading-relaxed mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                {/* Link */}
                <a
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#F56A01] hover:underline mt-auto"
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
