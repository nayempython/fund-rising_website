import Image from "next/image";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import PageBanner from "@/components/shared/PageBanner";

const events = [
  {
    day: "28", month: "Oct", year: "2026",
    title: "Blood Donation & Health Awareness Camp",
    location: "City Hospital Auditorium",
    time: "9:00 AM – 4:00 PM",
    tag: "Health",
    tagColor: "#2C8AEF",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
    desc: "Join us for a life-saving blood donation drive combined with free health check-ups and awareness sessions for the community.",
  },
  {
    day: "30", month: "Sep", year: "2026",
    title: "Online Crowdfunding Webinar for Social Causes",
    location: "Online Event (Zoom)",
    time: "2:00 PM – 5:00 PM",
    tag: "Online",
    tagColor: "#59A14F",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80",
    desc: "Learn how to run a successful crowdfunding campaign for social causes. Expert speakers will share tips, tools, and strategies.",
  },
  {
    day: "23", month: "Sep", year: "2026",
    title: "Charity Marathon: Run for a Cause",
    location: "City Park Grounds",
    time: "6:00 AM – 10:00 AM",
    tag: "Sports",
    tagColor: "#F56A01",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
    desc: "Lace up and run to make a difference! Every kilometre you complete raises funds for underprivileged children's education.",
  },
  {
    day: "20", month: "Aug", year: "2026",
    title: "Community Food Drive & Donation Camp",
    location: "Community Center Hall",
    time: "10:00 AM – 6:00 PM",
    tag: "Food Aid",
    tagColor: "#76B7B2",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80",
    desc: "Help us collect and distribute food packages to families in need. Volunteers and donors are welcome to participate.",
  },
  {
    day: "15", month: "Aug", year: "2026",
    title: "Back-to-School Stationery Drive",
    location: "Public Library, Main Hall",
    time: "9:00 AM – 1:00 PM",
    tag: "Education",
    tagColor: "#1E2F48",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80",
    desc: "Donate school supplies and help ensure every child starts the new academic year with the tools they need to succeed.",
  },
  {
    day: "10", month: "Jul", year: "2026",
    title: "Environmental Clean-Up Drive",
    location: "Riverside Park",
    time: "7:00 AM – 12:00 PM",
    tag: "Environment",
    tagColor: "#59A14F",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
    desc: "Join volunteers in cleaning up our local riverside and planting trees as part of our ongoing environmental sustainability initiative.",
  },
];

export default function EventsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16 md:pt-20">
        <PageBanner
          title="Events & Activities"
          subtitle="Join us at our upcoming events — every participation counts toward making a difference."
          breadcrumbs={["Events"]}
        />

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              {events.map((event, i) => (
                <div
                  key={i}
                  className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
                >
                  {/* Image strip */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    {/* Meta row */}
                    <div className="flex items-center gap-3 mb-3">
                      <span
                        className="text-xs font-semibold px-3 py-1 rounded-full"
                        style={{ backgroundColor: event.tagColor + "1A", color: event.tagColor }}
                      >
                        {event.tag}
                      </span>
                      <span className="text-[#636E7E] text-xs">
                        {event.day} {event.month} {event.year}
                      </span>
                    </div>

                    <h3 className="text-[#1B2D46] font-bold text-lg mb-2">{event.title}</h3>
                    <p className="text-[#636E7E] text-sm leading-relaxed mb-4 flex-1">{event.desc}</p>

                    {/* Location & Time */}
                    <div className="space-y-2 mb-5">
                      {[
                        { icon: "📍", text: event.location },
                        { icon: "🕐", text: event.time },
                      ].map((item) => (
                        <div key={item.icon} className="flex items-center gap-2 text-sm text-[#636E7E]">
                          <span>{item.icon}</span>
                          <span>{item.text}</span>
                        </div>
                      ))}
                    </div>

                    <a
                      href="/contact"
                      className="inline-flex items-center justify-center px-6 py-2.5 bg-[#1B2D46] hover:bg-[#F56A01] text-white text-sm font-semibold rounded-full transition-colors"
                    >
                      Register Now
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
