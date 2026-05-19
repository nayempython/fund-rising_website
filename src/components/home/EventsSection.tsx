const events = [
  {
    day: "28",
    month: "Oct",
    year: "2026",
    title: "Blood Donation & Health Awareness Camp",
    location: "City Hospital Auditorium",
  },
  {
    day: "30",
    month: "Sep",
    year: "2026",
    title: "Online Crowdfunding Webinar for Social Causes",
    location: "Online Event (Zoom)",
  },
  {
    day: "23",
    month: "Sep",
    year: "2026",
    title: "Charity Marathon: Run for a Cause",
    location: "City Park Grounds",
  },
  {
    day: "20",
    month: "Aug",
    year: "2026",
    title: "Community Food Drive & Donation Camp",
    location: "Community Center Hall",
  },
];

export default function EventsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-[#F56A01] text-sm font-semibold uppercase tracking-wider">
              Upcoming
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1B2D46] mt-2">
              Events & Activities
            </h2>
          </div>
          <a
            href="/events"
            className="self-start md:self-auto inline-flex items-center gap-1 text-sm font-semibold text-[#F56A01] hover:underline"
          >
            View All Events
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
              <path
                fillRule="evenodd"
                d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                clipRule="evenodd"
              />
            </svg>
          </a>
        </div>

        <div className="space-y-4">
          {events.map((event, i) => (
            <div
              key={i}
              className="flex items-center gap-6 p-6 bg-[#F1F6F7] rounded-2xl hover:shadow-sm transition-shadow group"
            >
              {/* Date badge */}
              <div className="flex-shrink-0 w-16 h-16 bg-[#1B2D46] group-hover:bg-[#F56A01] transition-colors rounded-xl flex flex-col items-center justify-center text-white">
                <span className="text-xl font-bold leading-none">{event.day}</span>
                <span className="text-xs font-medium opacity-80">{event.month}</span>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3 className="text-[#1B2D46] font-bold text-base mb-1 truncate">
                  {event.title}
                </h3>
                <div className="flex items-center gap-1 text-[#636E7E] text-sm">
                  <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 flex-shrink-0">
                    <path
                      fillRule="evenodd"
                      d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.757.433c.115.06.221.11.31.144a.765.765 0 00.157.04zm.31-10.433a2 2 0 11-4 0 2 2 0 014 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {event.location}
                </div>
              </div>

              {/* Arrow */}
              <a
                href="/events"
                className="flex-shrink-0 w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#1B2D46] hover:bg-[#F56A01] hover:text-white transition-colors shadow-sm"
              >
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                  <path
                    fillRule="evenodd"
                    d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
