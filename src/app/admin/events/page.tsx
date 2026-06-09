"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import PageBanner from "@/components/shared/PageBanner";
import useCurrentUser from "@/firebase/useCurrentUser";
import { useRouter } from "next/navigation";

interface Event {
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

const EMPTY_FORM = {
  title: "", description: "", image: "", location: "",
  date: "", time: "", tag: "", tagColor: "#2C8AEF",
};

export default function AdminEventsPage() {
  const { user, loading: authLoading } = useCurrentUser();
  const router = useRouter();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchEvents = async () => {
    const res = await fetch("/api/events");
    if (res.ok) setEvents(await res.json());
    setLoading(false);
  };

  useEffect(() => {
    if (!authLoading && !user) router.push("/login");
    if (user) fetchEvents();
  }, [user, authLoading]);

  const getToken = async () => user!.getIdToken();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);

    const token = await getToken();
    const url = editId ? `/api/events/${editId}` : "/api/events";
    const method = editId ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setSuccess(editId ? "Event updated!" : "Event created!");
      setForm(EMPTY_FORM);
      setEditId(null);
      await fetchEvents();
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Something went wrong.");
    }
    setSubmitting(false);
  };

  const handleEdit = (ev: Event) => {
    setEditId(ev.id);
    setForm({
      title: ev.title, description: ev.description, image: ev.image,
      location: ev.location, date: ev.date.split("T")[0], time: ev.time,
      tag: ev.tag, tagColor: ev.tagColor,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete event "${title}"? This will also remove all registrations.`)) return;
    const token = await getToken();
    const res = await fetch(`/api/events/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      setSuccess("Event deleted.");
      await fetchEvents();
    } else {
      setError("Failed to delete event.");
    }
  };

  if (authLoading || loading) {
    return <div className="min-h-screen flex items-center justify-center text-[var(--color-muted)]">Loading...</div>;
  }

  return (
    <>
      <Navbar />
      <PageBanner title="Manage Events" breadcrumbs={["Admin", "Events"]} />

      <div className="max-w-5xl mx-auto px-4 py-10 flex flex-col gap-10">
        {/* Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-xl font-bold text-[var(--color-navy)] mb-6">
            {editId ? "Edit Event" : "Create New Event"}
          </h2>

          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
          {success && <p className="text-green-600 text-sm mb-4">{success}</p>}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { label: "Title",     key: "title",       placeholder: "Event Title",         type: "text" },
              { label: "Location",  key: "location",    placeholder: "Dhaka Stadium",       type: "text" },
              { label: "Date",      key: "date",        placeholder: "",                    type: "date" },
              { label: "Time",      key: "time",        placeholder: "09:00 AM",            type: "text" },
              { label: "Tag",       key: "tag",         placeholder: "Education",           type: "text" },
              { label: "Image URL", key: "image",       placeholder: "https://...",         type: "url" },
            ].map(({ label, key, placeholder, type }) => (
              <div key={key} className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-[var(--color-navy)]">{label}</label>
                <input
                  type={type}
                  placeholder={placeholder}
                  value={(form as any)[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  required
                  className="p-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                />
              </div>
            ))}

            {/* Tag color */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold text-[var(--color-navy)]">Tag Color</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={form.tagColor}
                  onChange={(e) => setForm({ ...form, tagColor: e.target.value })}
                  className="w-12 h-10 border border-gray-200 rounded-lg cursor-pointer"
                />
                <span className="text-sm text-[var(--color-muted)]">{form.tagColor}</span>
              </div>
            </div>

            {/* Description — full width */}
            <div className="md:col-span-2 flex flex-col gap-1">
              <label className="text-sm font-semibold text-[var(--color-navy)]">Description</label>
              <textarea
                placeholder="Describe the event..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                required
                rows={3}
                className="p-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] resize-none"
              />
            </div>

            <div className="md:col-span-2 flex gap-3 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="bg-[var(--color-primary)] text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition disabled:opacity-60"
              >
                {submitting ? "Saving..." : editId ? "Update Event" : "Create Event"}
              </button>
              {editId && (
                <button
                  type="button"
                  onClick={() => { setEditId(null); setForm(EMPTY_FORM); setError(""); setSuccess(""); }}
                  className="border border-gray-200 text-[var(--color-navy)] font-semibold px-6 py-3 rounded-lg hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Events list */}
        <div>
          <h2 className="text-xl font-bold text-[var(--color-navy)] mb-4">
            All Events ({events.length})
          </h2>
          <div className="flex flex-col gap-3">
            {events.map((ev) => (
              <div key={ev.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex items-center gap-4">
                <img src={ev.image} alt={ev.title} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-[var(--color-navy)] truncate">{ev.title}</p>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <span
                      style={{ backgroundColor: ev.tagColor }}
                      className="text-white text-xs px-2 py-0.5 rounded font-semibold"
                    >
                      {ev.tag}
                    </span>
                    <span className="text-xs text-[var(--color-muted)]">
                      📅 {new Date(ev.date).toLocaleDateString()} · 📍 {ev.location}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleEdit(ev)}
                    className="text-sm font-semibold text-[var(--color-primary)] border border-[var(--color-primary)] px-3 py-1.5 rounded-lg hover:bg-orange-50 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(ev.id, ev.title)}
                    className="text-sm font-semibold text-red-500 border border-red-200 px-3 py-1.5 rounded-lg hover:bg-red-50 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}