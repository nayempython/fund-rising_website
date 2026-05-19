import { notFound } from "next/navigation";
import Image from "next/image";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";

type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

type BlogPost = {
  slug: string;
  title: string;
  date: string;
  tag: string;
  tagColor: string;
  image: string;
  readTime: string;
  excerpt: string;
  content: ContentBlock[];
};

const blogPosts: Record<string, BlogPost> = {
  "digital-giving": {
    slug: "digital-giving",
    title: "Digital Giving: How Technology is Transforming the Way We Donate",
    date: "20 April, 2026",
    tag: "Technology",
    tagColor: "#2C8AEF",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&q=80",
    readTime: "5 min read",
    excerpt:
      "Discover how digital platforms, mobile apps, and social media are revolutionizing charitable giving and making it easier than ever to support causes you care about.",
    content: [
      {
        type: "p",
        text: "The landscape of charitable giving has undergone a dramatic transformation over the past decade. Digital platforms, mobile applications, and social media have combined to create an ecosystem that makes giving more accessible, more transparent, and more impactful than ever before.",
      },
      { type: "h2", text: "The Rise of Mobile Giving" },
      {
        type: "p",
        text: "Smartphones have placed a donation button in the pocket of every potential donor. Mobile giving has grown by over 200% in the past five years, with platforms like Fundorex allowing supporters to donate with just a few taps. This accessibility has dramatically lowered the barrier to entry for first-time donors.",
      },
      {
        type: "p",
        text: "Push notifications, saved payment details, and intuitive mobile interfaces have made spontaneous giving a natural response to compelling stories. When a friend shares a campaign on social media, donors can contribute in under 60 seconds — without ever leaving their phone.",
      },
      { type: "h2", text: "Social Media as a Catalyst" },
      {
        type: "p",
        text: "Viral fundraising campaigns on social media have demonstrated the extraordinary power of networked giving. A single compelling story shared by thousands can raise more funds in 24 hours than a traditional gala might in an evening. Social proof — seeing friends and colleagues donate — motivates others to follow suit.",
      },
      {
        type: "ul",
        items: [
          "Peer-to-peer fundraising reaches new audiences organically",
          "Real-time progress tracking keeps donors engaged and motivated",
          "Social sharing amplifies campaign visibility exponentially",
          "Matching gift features double the impact of every donation",
        ],
      },
      { type: "h2", text: "Transparency and Trust" },
      {
        type: "p",
        text: "One of the biggest barriers to giving has always been donor uncertainty: where exactly does my money go? Modern platforms provide detailed impact reports, photo and video updates from the field, and real-time financial tracking. This transparency has significantly increased donor trust and retention.",
      },
      {
        type: "p",
        text: "When donors can see exactly how their contribution is being used — a specific child receiving meals, a well being drilled in a village, a student receiving textbooks — the emotional connection to the cause deepens and the likelihood of repeat giving increases dramatically.",
      },
      { type: "h2", text: "What the Future Holds" },
      {
        type: "p",
        text: "Emerging technologies like blockchain are beginning to offer unprecedented transparency in fund allocation. AI-powered platforms can now match donors with causes aligned to their values, while recurring giving models ensure nonprofits have the stable funding they need to plan long-term programs. The future of giving is digital — and it is brighter than ever.",
      },
    ],
  },

  "power-of-small-donations": {
    slug: "power-of-small-donations",
    title: "The Power of Small Donations: How Every Contribution Makes a Big Impact",
    date: "20 April, 2026",
    tag: "Impact",
    tagColor: "#59A14F",
    image: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=1200&q=80",
    readTime: "4 min read",
    excerpt:
      "Even the smallest donations can create ripple effects of change. Learn how micro-donations are collectively making a significant difference in communities worldwide.",
    content: [
      {
        type: "p",
        text: "It is easy to feel that a small donation — $5, $10, or $25 — couldn't possibly move the needle on the enormous challenges facing communities around the world. But this belief fundamentally misunderstands how collective giving works and the compounding power of community generosity.",
      },
      { type: "h2", text: "The Mathematics of Micro-Giving" },
      {
        type: "p",
        text: "If 10,000 people each donate $10, that is $100,000 — enough to fund a clean water project for an entire village, or provide school supplies for 500 children for a full academic year. The aggregation of small gifts creates transformative change at a scale that individual large donors rarely achieve alone.",
      },
      {
        type: "p",
        text: "This is the fundamental insight behind crowdfunding for social causes: no single person needs to carry the full weight of a problem. When a community rallies around a cause, every contribution — no matter how modest — adds meaningful momentum.",
      },
      { type: "h2", text: "Real Impact Numbers" },
      {
        type: "ul",
        items: [
          "$5 can provide a nutritious meal for a child for an entire week",
          "$15 can supply a student with textbooks for a full semester",
          "$25 can fund a comprehensive medical check-up for a family in need",
          "$50 can plant 50 trees as part of our urban reforestation program",
          "$100 can provide emergency food packages for an entire family for one month",
        ],
      },
      { type: "h2", text: "The Ripple Effect" },
      {
        type: "p",
        text: "Beyond the direct impact, small donations create ripple effects throughout communities. A child who receives school supplies performs better academically. A better education leads to higher earning potential. Higher earnings lift entire families out of poverty and allow them to contribute to their communities in turn. Your small gift is the first domino in a long chain of positive outcomes.",
      },
      {
        type: "p",
        text: "Studies consistently show that communities with stronger donor networks — even of modest givers — are more resilient in times of crisis, recover faster from natural disasters, and have stronger social cohesion overall.",
      },
      { type: "h2", text: "Building a Culture of Giving" },
      {
        type: "p",
        text: "Small, consistent donations also build a personal culture of generosity. Donors who start with modest contributions often increase their giving over time as they see the tangible results of their support. The habit of giving — regardless of amount — is one of the most valuable patterns a person can develop.",
      },
      {
        type: "p",
        text: "Do not wait until you feel you can give 'enough.' Give what you can, today. Your generosity, combined with thousands of others who feel exactly as you do, has the power to change the world.",
      },
    ],
  },

  "one-time-vs-monthly": {
    slug: "one-time-vs-monthly",
    title: "One-Time vs. Monthly Donations: Which Is Better for Nonprofits?",
    date: "06 April, 2026",
    tag: "Guide",
    tagColor: "#F56A01",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&q=80",
    readTime: "6 min read",
    excerpt:
      "Explore the benefits and drawbacks of one-time versus recurring donations and understand which giving model best supports nonprofit sustainability.",
    content: [
      {
        type: "p",
        text: "When it comes to charitable giving, donors often face a choice: make a single, perhaps larger, one-time gift, or commit to a smaller but consistent monthly donation. Both approaches have genuine value, but understanding the difference can help you maximize the impact of your generosity.",
      },
      { type: "h2", text: "The Case for One-Time Donations" },
      {
        type: "p",
        text: "One-time donations are ideal for responding to immediate crises — a natural disaster, a sudden medical emergency, or a time-sensitive campaign. They allow donors to give a larger lump sum that might fund a specific, tangible outcome: building a well, funding a surgery, or providing school supplies for an entire classroom.",
      },
      {
        type: "ul",
        items: [
          "Perfect for crisis response and time-sensitive urgent needs",
          "Can fund specific, visible outcomes with a single contribution",
          "No long-term financial commitment required from the donor",
          "Ideal for donors who prefer flexibility in their giving",
        ],
      },
      { type: "h2", text: "The Power of Monthly Giving" },
      {
        type: "p",
        text: "From a nonprofit perspective, monthly donors are extraordinarily valuable. Predictable, recurring revenue allows organizations to plan long-term programs, hire dedicated staff, and invest in sustainable infrastructure. A donor giving $25 per month contributes $300 per year — often more than they would have given in a single transaction.",
      },
      {
        type: "ul",
        items: [
          "Provides nonprofits with predictable, stable income for planning",
          "Reduces fundraising overhead and administrative costs significantly",
          "Allows for long-term program development and impact measurement",
          "Monthly donors give on average 42% more annually than one-time donors",
        ],
      },
      { type: "h2", text: "The Hidden Cost of Donor Acquisition" },
      {
        type: "p",
        text: "Nonprofits spend significant resources finding new donors. Acquiring a single new donor can cost anywhere from $30 to $150, depending on the channel. Monthly donors, however, stay engaged for an average of 5+ years, making them dramatically more cost-effective than one-time donors who rarely give again without significant re-engagement effort.",
      },
      { type: "h2", text: "Which Should You Choose?" },
      {
        type: "p",
        text: "The honest answer is: both have a role to play. If you are new to charitable giving, a monthly donation — even a modest one — is often the most impactful choice. It gives the organizations you support the stability they need to do their best work.",
      },
      {
        type: "p",
        text: "If you want to respond to a specific, urgent cause, a one-time gift is entirely appropriate. The key is to give intentionally, consistently, and in whatever way best aligns with your personal financial situation and giving goals.",
      },
      { type: "h2", text: "The Fundorex Approach" },
      {
        type: "p",
        text: "At Fundorex, we support both giving models. You can make a one-time donation to any active campaign, or set up a recurring monthly gift to the causes closest to your heart. What matters most is not the structure of your giving, but the act of giving itself. Start today — your community needs you.",
      },
    ],
  },
};

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts[slug];
  if (!post) notFound();

  return (
    <>
      <Navbar />
      <main className="pt-16 md:pt-20 min-h-screen bg-white">
        {/* Hero Image */}
        <div className="relative w-full h-72 md:h-96 overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute bottom-6 left-0 right-0 px-6 max-w-4xl mx-auto">
            <span
              className="text-xs font-semibold px-3 py-1 rounded-full inline-block"
              style={{ backgroundColor: post.tagColor + "33", color: "white" }}
            >
              {post.tag}
            </span>
          </div>
        </div>

        {/* Article Body */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
          {/* Meta */}
          <div className="flex items-center gap-3 text-[#636E7E] text-sm mb-4">
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-[#1B2D46] leading-tight mb-6">
            {post.title}
          </h1>

          {/* Excerpt / Lead */}
          <p className="text-[#636E7E] text-lg leading-relaxed border-l-4 border-[#F56A01] pl-5 mb-10">
            {post.excerpt}
          </p>

          {/* Content Blocks */}
          <div className="space-y-5">
            {post.content.map((block, i) => {
              if (block.type === "h2") {
                return (
                  <h2 key={i} className="text-xl font-bold text-[#1B2D46] pt-4">
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "ul") {
                return (
                  <ul key={i} className="space-y-2 pl-5">
                    {block.items.map((item) => (
                      <li key={item} className="text-[#636E7E] leading-relaxed flex gap-2">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#F56A01] flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={i} className="text-[#636E7E] leading-relaxed">
                  {block.text}
                </p>
              );
            })}
          </div>

          {/* Divider */}
          <div className="border-t border-gray-100 my-12" />

          {/* CTA Banner */}
          <div
            className="rounded-2xl p-8 text-center"
            style={{ background: "linear-gradient(135deg, #1B2D46 0%, #0d1e30 100%)" }}
          >
            <p className="text-white font-bold text-xl mb-2">Ready to Make a Difference?</p>
            <p className="text-white/70 text-sm mb-6">
              Your donation — however small — helps us create the change you just read about.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="/donations"
                className="px-8 py-3 bg-[#F56A01] hover:bg-orange-600 text-white font-semibold rounded-full transition-colors text-sm"
              >
                Donate Now
              </a>
              <a
                href="/donations"
                className="px-8 py-3 border-2 border-white/50 hover:border-white text-white font-semibold rounded-full transition-colors text-sm"
              >
                View All Campaigns
              </a>
            </div>
          </div>

          {/* Back */}
          <div className="mt-8 text-center">
            <a
              href="/"
              className="text-sm text-[#636E7E] hover:text-[#F56A01] transition-colors"
            >
              ← Back to Home
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
