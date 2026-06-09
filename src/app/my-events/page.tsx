"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import PageBanner from "@/components/shared/PageBanner";
import useCurrentUser from "@/firebase/useCurrentUser";

interface EventItem {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
  time: string;
  location: string;
  tag: string;
}

interface Registration {
  id: string;
  eventId: string;
  event: EventItem;
}

export default function MyEventsPage() {
  const { user, loading } = useCurrentUser();
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [fetching, setFetching] = useState(true);
  const [processing, setProcessing] = useState<string | null>(null);

  const fetchMyEvents = async () => {
    if (!user) return;

    try {
      setFetching(true);

      const res = await fetch(
        `/api/events/my-registrations?userId=${user.uid}`
      );

      const data = await res.json();

      if (res.ok && Array.isArray(data.registrations)) {
        setRegistrations(data.registrations);
      } else {
        setRegistrations([]);
      }
    } catch (error) {
      console.error("Fetch my events error:", error);
      setRegistrations([]);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    if (!loading && user) {
      fetchMyEvents();
    } else if (!loading && !user) {
      setFetching(false);
    }
  }, [loading, user]);

  const handleCancel = async (eventId: string) => {
    if (!user) {
      alert("Please login first");
      return;
    }

    const confirmCancel = confirm(
      "Are you sure you want to cancel this registration?"
    );

    if (!confirmCancel) return;

    try {
      setProcessing(eventId);

      const res = await fetch("/api/events/register", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: user.uid,
          eventId,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Failed to cancel registration");
        return;
      }

      setRegistrations((prev) =>
        prev.filter((registration) => registration.eventId !== eventId)
      );

      alert(data.message || "Registration cancelled");
    } catch (error) {
      console.error("Cancel registration error:", error);
      alert("Something went wrong");
    } finally {
      setProcessing(null);
    }
  };

  return (
    <>
      <Navbar />

      <PageBanner
        title="My Registered Events"
        description="View and manage the events you have registered for"
      />

      <section className="max-w-7xl mx-auto px-4 py-12">
        {loading || fetching ? (
          <p className="text-center text-gray-500">Loading your events...</p>
        ) : !user ? (
          <p className="text-center text-gray-500">
            Please login to view your registered events.
          </p>
        ) : registrations.length === 0 ? (
          <p className="text-center text-gray-500">
            You have not registered for any events yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {registrations.map((registration) => {
              const event = registration.event;

              return (
                <div
                  key={registration.id}
                  className="bg-white shadow-lg rounded-xl overflow-hidden"
                >
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-48 object-cover"
                  />

                  <div className="p-5">
                    <span className="inline-block bg-[#1B2D46] text-white text-sm px-3 py-1 rounded mb-3">
                      {event.tag}
                    </span>

                    <h3 className="text-xl font-bold text-[#1B2D46]">
                      {event.title}
                    </h3>

                    <p className="text-gray-600 mt-2">{event.location}</p>

                    <p className="text-gray-600 mt-1">
                      {new Date(event.date).toLocaleDateString()} | {event.time}
                    </p>

                    <p className="text-gray-700 mt-3">{event.description}</p>

                    <button
                      onClick={() => handleCancel(event.id)}
                      disabled={processing === event.id}
                      className="mt-5 w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition disabled:opacity-60"
                    >
                      {processing === event.id
                        ? "Cancelling..."
                        : "Cancel Registration"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}