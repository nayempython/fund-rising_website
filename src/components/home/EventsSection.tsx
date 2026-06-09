"use client";

import { useEffect, useState } from "react";
import useCurrentUser from "@/firebase/useCurrentUser";

interface EventType {
  id: string;
  title: string;
  description: string;
  image: string;
  location: string;
  date: string;
  time: string;
  tag: string;
  tagColor: string;
}

export default function EventsSection() {
  const { user } = useCurrentUser();
  const [events, setEvents] = useState<EventType[]>([]);
  const [registeredEvents, setRegisteredEvents] = useState<string[]>([]);
  const [processing, setProcessing] = useState<string | null>(null);

  // Fetch events dynamically from Prisma API
useEffect(() => {
  async function fetchEvents() {
    try {
      const res = await fetch("/api/events");

      if (!res.ok) {
        const errorText = await res.text();
        console.error("/api/events failed:", errorText);
        setEvents([]);
        return;
      }

      const data = await res.json();

      if (Array.isArray(data)) {
        setEvents(data);
      } else {
        console.error("Invalid /api/events response:", data);
        setEvents([]);
      }
    } catch (err) {
      console.error("Failed to fetch events:", err);
      setEvents([]);
    }
  }

  fetchEvents();
}, []);

  // Handle event registration
const handleRegister = async (eventId: string) => {
  if (!user) {
    alert("Please login first");
    return;
  }

  try {
    setProcessing(eventId);

    const res = await fetch("/api/events/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
body: JSON.stringify({
  eventId,
  userId: user.uid,
  email: user.email,
}),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Registration failed");
      return;
    }

    setRegisteredEvents((prev) => [...prev, eventId]);

    alert(data.message || "Registered successfully!");
  } catch (error) {
    console.error("Register error:", error);
    alert("Something went wrong");
  } finally {
    setProcessing(null);
  }
};

  // Handle donations
  const handleDonate = async (campaignSlug: string, amount: number) => {
    if (!user) return alert("Please log in to donate");

    setProcessing(campaignSlug);
    try {
      const token = await user.getIdToken();
      const res = await fetch("/api/donate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ campaignSlug, amount, userId: user.uid }),
      });
      const data = await res.json();
      if (data.success) alert("Donation successful!");
      else alert("Donation failed: " + data.error);
    } catch (err) {
      alert("Donation failed. Try again.");
      console.error(err);
    } finally {
      setProcessing(null);
    }
  };

  return (
    <section className="py-20 bg-[var(--color-light-bg)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-[var(--color-navy)] mb-8">
          Upcoming Events & Active Campaigns
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((e) => (
            <div
              key={e.id}
              className="bg-white shadow-lg rounded-xl overflow-hidden"
            >
              <img
                src={e.image || "/default-avatar.png"}
                alt={e.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <span
                  style={{ backgroundColor: e.tagColor }}
                  className="px-2 py-1 text-xs font-semibold text-white rounded"
                >
                  {e.tag}
                </span>
                <h3 className="text-lg font-bold mt-2">{e.title}</h3>
                <p className="text-[var(--color-muted)] mt-1">{e.location}</p>
                <p className="text-[var(--color-muted)] text-sm mt-1">
                  {e.date} | {e.time}
                </p>
                <p className="mt-2 text-[var(--color-muted)] text-sm">
                  {e.description}
                </p>

                <div className="mt-4 flex gap-2">
                  <button
  onClick={() => handleRegister(e.id)}
  disabled={
    processing === e.id || registeredEvents.includes(e.id)
  }
  className="mt-4 w-full bg-[#F56A01] text-white py-2 rounded-lg hover:opacity-90 transition disabled:opacity-50"
>
  {processing === e.id
    ? "Processing..."
    : registeredEvents.includes(e.id)
    ? "Registered"
    : "Register Now"}
</button>

                  <button
                    onClick={() => handleDonate(e.id, 50)}
                    disabled={processing === e.id}
                    className="flex-1 py-2 rounded bg-[var(--color-secondary)] text-white hover:opacity-90 transition"
                  >
                    {processing === e.id ? "Processing..." : "Donate $50"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}