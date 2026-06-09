// "use client";

// import { useEffect, useState } from "react";
// import Navbar from "@/components/home/Navbar";
// import Footer from "@/components/home/Footer";
// import PageBanner from "@/components/shared/PageBanner";
// import useCurrentUser from "@/firebase/useCurrentUser";

// interface RegisteredEvent {
//   registrationId: string;
//   eventId: string;
//   eventTitle: string;
//   eventDate: string;
//   eventLocation: string;
//   registeredAt: string;
//   status: string;
// }

// interface Donation {
//   amount: number;
//   campaignSlug: string;
//   donatedAt: string;
// }

// interface CreatedCampaign {
//   slug: string;
//   title: string;
//   raised: number;
//   goal: number;
//   createdAt: string;
// }

// interface DashboardData {
//   user: {
//     uid: string;
//     email: string;
//     name?: string | null;
//     role: "ADMIN" | "USER";
//   };
//   stats: {
//     totalEventsRegistered: number;
//     totalDonationAmount: number;
//     totalDonations: number;
//     totalCampaignsCreated: number;
//   };
//   registeredEvents: RegisteredEvent[];
//   donations: Donation[];
//   createdCampaigns: CreatedCampaign[];
// }

// export default function DashboardPage() {
//   const { user, loading: authLoading } = useCurrentUser();
//   const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
//   const [dataLoading, setDataLoading] = useState(false);
//   const [error, setError] = useState<string>("");

//   useEffect(() => {
//     if (!user) return;

//     const fetchDashboard = async () => {
//       setDataLoading(true);
//       try {
//         const idToken = await user.getIdToken();
//         const res = await fetch("/api/user/dashboard", {
//           headers: { Authorization: `Bearer ${idToken}` },
//         });

//         if (!res.ok) {
//           const data = await res.json().catch(() => ({}));
//           setError(data.error || "Failed to load dashboard.");
//           return;
//         }

//         const data = await res.json();
//         setDashboardData(data);
//       } catch (err) {
//         console.error(err);
//         setError("Unable to load dashboard data.");
//       } finally {
//         setDataLoading(false);
//       }
//     };

//     fetchDashboard();
//   }, [user]);

//   const handleCancelRegistration = async (registrationId: string) => {
//     if (!user) return;
//     const idToken = await user.getIdToken();

//     const res = await fetch("/api/events/register/cancel", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${idToken}`,
//       },
//       body: JSON.stringify({ registrationId }),
//     });

//     if (res.ok) {
//       // Optimistically remove from list
//       setDashboardData((prev) => {
//         if (!prev) return prev;
//         return {
//           ...prev,
//           registeredEvents: prev.registeredEvents.filter(
//             (e) => e.registrationId !== registrationId
//           ),
//           stats: {
//             ...prev.stats,
//             totalEventsRegistered: prev.stats.totalEventsRegistered - 1,
//           },
//         };
//       });
//     } else {
//       alert("Failed to cancel registration. Please try again.");
//     }
//   };

//   if (authLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-[var(--color-muted)]">
//         Loading...
//       </div>
//     );
//   }

//   if (!user) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-[var(--color-muted)]">
//         Please{" "}
//         <a href="/login" className="text-[var(--color-primary)] ml-1 underline">
//           log in
//         </a>{" "}
//         to access the dashboard.
//       </div>
//     );
//   }

//   return (
//     <>
//       <Navbar />
//       <PageBanner title="Dashboard" description="Your campaigns, donations, and events" />

//       <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col gap-10">
//         {/* Loading / Error states */}
//         {dataLoading && (
//           <p className="text-center text-[var(--color-muted)]">Loading your data...</p>
//         )}
//         {error && (
//           <p className="text-center text-red-500">{error}</p>
//         )}

//         {dashboardData && (
//           <>
//             {/* Admin Banner */}
//             {dashboardData.user.role === "ADMIN" && (
//               <div className="bg-[var(--color-navy)] text-white rounded-2xl p-6 flex flex-col gap-2">
//                 <h2 className="text-xl font-bold">🛡️ Admin Panel</h2>
//                 <p className="text-white/80 text-sm">
//                   You have admin access. You can create and manage campaigns and events.
//                 </p>
//                 <div className="flex gap-3 mt-2 flex-wrap">
//                   <a
//                     href="/admin/campaigns"
//                     className="bg-white text-[var(--color-navy)] font-semibold px-4 py-2 rounded-lg text-sm hover:bg-gray-100 transition"
//                   >
//                     Manage Campaigns
//                   </a>
//                   <a
//                     href="/admin/events"
//                     className="bg-white text-[var(--color-navy)] font-semibold px-4 py-2 rounded-lg text-sm hover:bg-gray-100 transition"
//                   >
//                     Manage Events
//                   </a>
//                 </div>
//               </div>
//             )}

//             {/* Welcome + Stats */}
//             <div>
//               <h2 className="text-2xl font-bold text-[var(--color-navy)] mb-1">
//                 Welcome, {dashboardData.user.name || dashboardData.user.email} 👋
//               </h2>
//               <p className="text-[var(--color-muted)] text-sm mb-6">
//                 Role:{" "}
//                 <span className="font-semibold uppercase">{dashboardData.user.role}</span>
//               </p>

//               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                 {[
//                   {
//                     label: "Events Registered",
//                     value: dashboardData.stats.totalEventsRegistered,
//                   },
//                   {
//                     label: "Total Donated",
//                     value: `৳${dashboardData.stats.totalDonationAmount.toLocaleString()}`,
//                   },
//                   {
//                     label: "Donations Made",
//                     value: dashboardData.stats.totalDonations,
//                   },
//                   {
//                     label: "Campaigns Created",
//                     value: dashboardData.stats.totalCampaignsCreated,
//                   },
//                 ].map((stat) => (
//                   <div
//                     key={stat.label}
//                     className="bg-white rounded-xl shadow-md p-5 flex flex-col gap-1"
//                   >
//                     <span className="text-[var(--color-muted)] text-xs">{stat.label}</span>
//                     <span className="text-2xl font-bold text-[var(--color-navy)]">
//                       {stat.value}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Registered Events */}
//             <div>
//               <h3 className="text-xl font-semibold text-[var(--color-navy)] mb-4">
//                 Your Registered Events
//               </h3>
//               {dashboardData.registeredEvents.length > 0 ? (
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                   {dashboardData.registeredEvents.map((event) => (
//                     <div
//                       key={event.registrationId}
//                       className="bg-white shadow-md rounded-xl p-5 flex flex-col gap-2"
//                     >
//                       <h4 className="text-lg font-bold text-[var(--color-navy)]">
//                         {event.eventTitle}
//                       </h4>
//                       <p className="text-[var(--color-muted)] text-sm">
//                         📅 {new Date(event.eventDate).toLocaleDateString("en-US", {
//                           year: "numeric",
//                           month: "long",
//                           day: "numeric",
//                         })}
//                       </p>
//                       <p className="text-[var(--color-muted)] text-sm">
//                         📍 {event.eventLocation}
//                       </p>
//                       <span
//                         className={`text-xs font-semibold px-2 py-1 rounded self-start ${
//                           event.status === "ACTIVE"
//                             ? "bg-green-100 text-green-700"
//                             : "bg-gray-100 text-gray-500"
//                         }`}
//                       >
//                         {event.status}
//                       </span>
//                       {event.status === "ACTIVE" && (
//                         <button
//                           onClick={() => handleCancelRegistration(event.registrationId)}
//                           className="mt-2 text-red-500 text-sm font-semibold hover:underline self-start"
//                         >
//                           Cancel Registration
//                         </button>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               ) : (
//                 <p className="text-[var(--color-muted)]">No registered events yet.</p>
//               )}
//             </div>

//             {/* Donations */}
//             <div>
//               <h3 className="text-xl font-semibold text-[var(--color-navy)] mb-4">
//                 Your Donations
//               </h3>
//               {dashboardData.donations.length > 0 ? (
//                 <ul className="space-y-3">
//                   {dashboardData.donations.map((d, idx) => (
//                     <li
//                       key={idx}
//                       className="bg-white p-4 rounded-xl shadow-md flex justify-between items-center"
//                     >
//                       <div>
//                         <p className="font-semibold text-[var(--color-navy)]">
//                           {d.campaignSlug}
//                         </p>
//                         <p className="text-[var(--color-muted)] text-sm">
//                           {new Date(d.donatedAt).toLocaleDateString()}
//                         </p>
//                       </div>
//                       <span className="text-lg font-bold text-[var(--color-primary)]">
//                         ৳{d.amount.toLocaleString()}
//                       </span>
//                     </li>
//                   ))}
//                 </ul>
//               ) : (
//                 <p className="text-[var(--color-muted)]">No donations yet.</p>
//               )}
//             </div>

//             {/* Created Campaigns (shown to admins or users who created campaigns) */}
//             {dashboardData.createdCampaigns.length > 0 && (
//               <div>
//                 <h3 className="text-xl font-semibold text-[var(--color-navy)] mb-4">
//                   Campaigns You Created
//                 </h3>
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                   {dashboardData.createdCampaigns.map((c) => (
//                     <div
//                       key={c.slug}
//                       className="bg-white shadow-md rounded-xl p-5 flex flex-col gap-2"
//                     >
//                       <h4 className="text-lg font-bold text-[var(--color-navy)]">{c.title}</h4>
//                       <div className="w-full bg-gray-100 rounded-full h-2 mt-1">
//                         <div
//                           className="bg-[var(--color-primary)] h-2 rounded-full"
//                           style={{
//                             width: `${Math.min(100, Math.round((c.raised / c.goal) * 100))}%`,
//                           }}
//                         />
//                       </div>
//                       <p className="text-[var(--color-muted)] text-sm">
//                         ৳{c.raised.toLocaleString()} raised of ৳{c.goal.toLocaleString()}
//                       </p>
//                       <a
//                         href={`/campaigns/${c.slug}`}
//                         className="text-[var(--color-primary)] text-sm font-semibold hover:underline self-start"
//                       >
//                         View Campaign →
//                       </a>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </>
//         )}
//       </div>

//       <Footer />
//     </>
//   );
// }
"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import useCurrentUser from "@/firebase/useCurrentUser";
import Link from "next/link";

interface RegisteredEvent {
  registrationId: string;
  eventId: string;
  eventTitle: string;
  eventDate: string;
  eventLocation: string;
  registeredAt: string;
  status: string;
}

interface Donation {
  amount: number;
  campaignSlug: string;
  donatedAt: string;
}

interface CreatedCampaign {
  slug: string;
  title: string;
  raised: number;
  goal: number;
  createdAt: string;
}

interface DashboardData {
  stats: {
    totalEventsRegistered: number;
    totalDonations: number;
    totalDonationAmount: number;
    totalCampaignsCreated: number;
  };
  registeredEvents: RegisteredEvent[];
  donations: Donation[];
  createdCampaigns: CreatedCampaign[];
}

const tabs = ["Overview", "Events", "Donations", "Campaigns"] as const;
type Tab = (typeof tabs)[number];

export default function DashboardPage() {
  const { user, updateUser, loading: authLoading } = useCurrentUser();
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [dataLoading, setDataLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const [activeTab, setActiveTab] = useState<Tab>("Overview");
  const [nameInput, setNameInput] = useState("");
  const [savingName, setSavingName] = useState(false);
  const [nameSaved, setNameSaved] = useState(false);

  useEffect(() => {
    if (user) {
      setNameInput(user.displayName || user.name || "");
      fetchDashboard();
    }
  }, [user]);

  const fetchDashboard = async () => {
    setDataLoading(true);
    try {
      const idToken = await user!.getIdToken();
      const res = await fetch("/api/user/dashboard", {
        headers: { Authorization: `Bearer ${idToken}` },
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Failed to load dashboard.");
        return;
      }
      const data: DashboardData = await res.json();
      setDashboardData(data);
    } catch {
      setError("Failed to load dashboard.");
    } finally {
      setDataLoading(false);
    }
  };

  const handleProfileUpdate = async () => {
    if (!user || !nameInput.trim()) return;
    setSavingName(true);
    try {
      await updateUser({ name: nameInput.trim() });
      setNameSaved(true);
      setTimeout(() => setNameSaved(false), 3000);
    } finally {
      setSavingName(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F8FA]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full border-4 border-[#F56A01] border-t-transparent animate-spin" />
          <p className="text-[#1B2D46] font-medium text-sm">Loading your dashboard…</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F8FA]">
        <div className="text-center">
          <p className="text-[#1B2D46] text-lg font-semibold mb-2">You&apos;re not logged in</p>
          <Link href="/login" className="text-[#F56A01] underline text-sm">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  const stats = dashboardData?.stats;
  const displayName = user.displayName || user.name || user.email?.split("@")[0] || "User";
  const isAdmin = user.role === "ADMIN";

  return (
    <div className="min-h-screen bg-[#F7F8FA] flex flex-col">
      <Navbar />

      {/* Hero header */}
      <div className="bg-[#1B2D46] mt-16 md:mt-20 px-6 py-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-[#F56A01] text-xs font-bold uppercase tracking-widest mb-1">
              {isAdmin ? "Admin Dashboard" : "My Dashboard"}
            </p>
            <h1 className="text-white text-3xl font-bold">
              Welcome back, {displayName} 👋
            </h1>
            <p className="text-white/50 text-sm mt-1">{user.email}</p>
          </div>
          {isAdmin && (
            <div className="flex gap-3 flex-wrap">
              <Link
                href="/admin/campaigns"
                className="bg-[#F56A01] text-white text-sm font-semibold px-4 py-2 rounded-lg hover:opacity-90 transition"
              >
                Manage Campaigns
              </Link>
              <Link
                href="/admin/events"
                className="bg-white/10 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-white/20 transition"
              >
                Manage Events
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Stat cards */}
      <div className="max-w-6xl mx-auto w-full px-6 -mt-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            {
              label: "Events Joined",
              value: stats?.totalEventsRegistered ?? "—",
              icon: "🗓️",
              color: "bg-white",
            },
            {
              label: "Total Donated",
              value: stats ? `$${stats.totalDonationAmount.toLocaleString()}` : "—",
              icon: "💸",
              color: "bg-[#FFF4EC]",
            },
            {
              label: "Donations Made",
              value: stats?.totalDonations ?? "—",
              icon: "🤝",
              color: "bg-white",
            },
            {
              label: "Campaigns Created",
              value: stats?.totalCampaignsCreated ?? "—",
              icon: "📢",
              color: "bg-[#EFF6FF]",
            },
          ].map((s) => (
            <div
              key={s.label}
              className={`${s.color} rounded-2xl p-5 shadow-sm flex flex-col gap-2`}
            >
              <span className="text-2xl">{s.icon}</span>
              <p className="text-[#1B2D46] text-2xl font-bold">{s.value}</p>
              <p className="text-[#6B7280] text-xs font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tab bar */}
      <div className="max-w-6xl mx-auto w-full px-6 mt-8">
        <div className="flex gap-1 bg-white rounded-xl p-1 shadow-sm w-fit">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                activeTab === tab
                  ? "bg-[#F56A01] text-white shadow"
                  : "text-[#6B7280] hover:text-[#1B2D46]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="max-w-6xl mx-auto w-full px-6 mt-6 pb-16 flex-1">
        {error && (
          <p className="text-red-500 text-sm mb-4 bg-red-50 border border-red-100 rounded-lg px-4 py-3">
            {error}
          </p>
        )}

        {dataLoading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 rounded-full border-4 border-[#F56A01] border-t-transparent animate-spin" />
          </div>
        ) : (
          <>
            {/* OVERVIEW TAB */}
            {activeTab === "Overview" && (
              <div className="grid md:grid-cols-3 gap-6">
                {/* Update Name Card */}
                <div className="bg-white rounded-2xl shadow-sm p-6 flex flex-col gap-4">
                  <h2 className="text-[#1B2D46] font-bold text-base">Update Display Name</h2>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="Your display name"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#F56A01]/30"
                  />
                  <button
                    onClick={handleProfileUpdate}
                    disabled={savingName}
                    className="bg-[#F56A01] text-white text-sm font-semibold py-2 rounded-lg hover:opacity-90 transition disabled:opacity-60"
                  >
                    {savingName ? "Saving…" : nameSaved ? "✓ Saved!" : "Save Name"}
                  </button>
                </div>

                {/* Recent donations */}
                <div className="bg-white rounded-2xl shadow-sm p-6 md:col-span-2">
                  <h2 className="text-[#1B2D46] font-bold text-base mb-4">Recent Donations</h2>
                  {dashboardData?.donations.length ? (
                    <ul className="space-y-3">
                      {dashboardData.donations.slice(0, 4).map((d, i) => (
                        <li key={i} className="flex items-center justify-between text-sm border-b pb-2 last:border-0">
                          <div>
                            <p className="font-semibold text-[#1B2D46]">{d.campaignSlug}</p>
                            <p className="text-[#9CA3AF] text-xs">{new Date(d.donatedAt).toLocaleDateString()}</p>
                          </div>
                          <span className="font-bold text-[#F56A01]">${d.amount}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-[#9CA3AF] text-sm">No donations yet.</p>
                  )}
                </div>
              </div>
            )}

            {/* EVENTS TAB */}
            {activeTab === "Events" && (
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b flex items-center justify-between">
                  <h2 className="text-[#1B2D46] font-bold">Registered Events</h2>
                  <Link href="/events" className="text-[#F56A01] text-sm font-semibold hover:underline">Browse Events →</Link>
                </div>
                {dashboardData?.registeredEvents.length ? (
                  <div className="divide-y">
                    {dashboardData.registeredEvents.map((e) => (
                      <div key={e.registrationId} className="px-6 py-4 flex items-start justify-between gap-4">
                        <div>
                          <p className="font-semibold text-[#1B2D46] text-sm">{e.eventTitle}</p>
                          <p className="text-[#9CA3AF] text-xs mt-0.5">
                            📅 {new Date(e.eventDate).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                            &nbsp;·&nbsp;📍 {e.eventLocation}
                          </p>
                        </div>
                        <span
                          className={`text-xs font-bold px-2.5 py-1 rounded-full shrink-0 ${
                            e.status === "ACTIVE"
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          {e.status}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="px-6 py-10 text-[#9CA3AF] text-sm text-center">You haven&apos;t registered for any events yet.</p>
                )}
              </div>
            )}

            {/* DONATIONS TAB */}
            {activeTab === "Donations" && (
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b">
                  <h2 className="text-[#1B2D46] font-bold">All Donations</h2>
                </div>
                {dashboardData?.donations.length ? (
                  <div className="divide-y">
                    {dashboardData.donations.map((d, i) => (
                      <div key={i} className="px-6 py-4 flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-[#1B2D46] text-sm">{d.campaignSlug}</p>
                          <p className="text-[#9CA3AF] text-xs">{new Date(d.donatedAt).toLocaleDateString()}</p>
                        </div>
                        <span className="font-bold text-[#F56A01]">${d.amount}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="px-6 py-10 text-[#9CA3AF] text-sm text-center">No donations yet.</p>
                )}
              </div>
            )}

            {/* CAMPAIGNS TAB */}
            {activeTab === "Campaigns" && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {dashboardData?.createdCampaigns.length ? (
                  dashboardData.createdCampaigns.map((c) => {
                    const pct = Math.min(100, Math.round((c.raised / c.goal) * 100));
                    return (
                      <div key={c.slug} className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-3">
                        <h3 className="font-bold text-[#1B2D46] text-sm">{c.title}</h3>
                        <div className="w-full bg-gray-100 rounded-full h-2">
                          <div
                            className="bg-[#F56A01] h-2 rounded-full transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <p className="text-[#9CA3AF] text-xs">
                          ${c.raised.toLocaleString()} raised of ${c.goal.toLocaleString()} ({pct}%)
                        </p>
                        <Link
                          href={`/campaigns/${c.slug}`}
                          className="text-[#F56A01] text-xs font-semibold hover:underline self-start"
                        >
                          View Campaign →
                        </Link>
                      </div>
                    );
                  })
                ) : (
                  <div className="md:col-span-3 bg-white rounded-2xl shadow-sm px-6 py-10 text-center">
                    <p className="text-[#9CA3AF] text-sm">No campaigns created yet.</p>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>

      <Footer />
    </div>
  );
}