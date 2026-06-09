"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import PageBanner from "@/components/shared/PageBanner";
import useCurrentUser from "@/firebase/useCurrentUser";
import { useRouter } from "next/navigation";

interface Campaign {
  slug: string;
  title: string;
  tag: string;
  tagColor: string;
  image: string;
  raised: number;
  goal: number;
  donations: number;
}

const EMPTY_FORM = { slug: "", title: "", tag: "", tagColor: "#2C8AEF", image: "", goal: "" };

export default function AdminCampaignsPage() {
  const { user, loading: authLoading } = useCurrentUser();
  const router = useRouter();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editSlug, setEditSlug] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchCampaigns = async () => {
    const res = await fetch("/api/campaigns");
    if (res.ok) setCampaigns(await res.json());
    setLoading(false);
  };

  useEffect(() => {
    if (!authLoading && !user) router.push("/login");
    if (user) fetchCampaigns();
  }, [user, authLoading]);

  const getToken = async () => user!.getIdToken();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);

    const token = await getToken();
    const url = editSlug ? `/api/campaigns/${editSlug}` : "/api/campaigns";
    const method = editSlug ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ ...form, goal: Number(form.goal) }),
    });

    if (res.ok) {
      setSuccess(editSlug ? "Campaign updated!" : "Campaign created!");
      setForm(EMPTY_FORM);
      setEditSlug(null);
      await fetchCampaigns();
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Something went wrong.");
    }
    setSubmitting(false);
  };

  const handleEdit = (c: Campaign) => {
    setEditSlug(c.slug);
    setForm({ slug: c.slug, title: c.title, tag: c.tag, tagColor: c.tagColor, image: c.image, goal: String(c.goal) });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (slug: string) => {
    if (!confirm(`Delete campaign "${slug}"? This cannot be undone.`)) return;
    const token = await getToken();
    const res = await fetch(`/api/campaigns/${slug}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      setSuccess("Campaign deleted.");
      await fetchCampaigns();
    } else {
      setError("Failed to delete campaign.");
    }
  };

  if (authLoading || loading) {
    return <div className="min-h-screen flex items-center justify-center text-[var(--color-muted)]">Loading...</div>;
  }

  return (
    <>
      <Navbar />
      <PageBanner title="Manage Campaigns" breadcrumbs={["Admin", "Campaigns"]} />

      <div className="max-w-5xl mx-auto px-4 py-10 flex flex-col gap-10">
        {/* Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-xl font-bold text-[var(--color-navy)] mb-6">
            {editSlug ? `Editing: ${editSlug}` : "Create New Campaign"}
          </h2>

          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
          {success && <p className="text-green-600 text-sm mb-4">{success}</p>}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { label: "Slug (URL key)", key: "slug", placeholder: "my-campaign", type: "text", disabled: !!editSlug },
              { label: "Title", key: "title", placeholder: "Campaign Title", type: "text" },
              { label: "Tag / Category", key: "tag", placeholder: "Education", type: "text" },
              { label: "Goal (৳)", key: "goal", placeholder: "50000", type: "number" },
              { label: "Image URL", key: "image", placeholder: "https://...", type: "url" },
            ].map(({ label, key, placeholder, type, disabled }) => (
              <div key={key} className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-[var(--color-navy)]">{label}</label>
                <input
                  type={type}
                  placeholder={placeholder}
                  value={(form as any)[key]}
                  disabled={disabled}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  required
                  className="p-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] disabled:bg-gray-50 disabled:text-gray-400"
                />
              </div>
            ))}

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

            <div className="md:col-span-2 flex gap-3 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="bg-[var(--color-primary)] text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition disabled:opacity-60"
              >
                {submitting ? "Saving..." : editSlug ? "Update Campaign" : "Create Campaign"}
              </button>
              {editSlug && (
                <button
                  type="button"
                  onClick={() => { setEditSlug(null); setForm(EMPTY_FORM); setError(""); setSuccess(""); }}
                  className="border border-gray-200 text-[var(--color-navy)] font-semibold px-6 py-3 rounded-lg hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Campaign list */}
        <div>
          <h2 className="text-xl font-bold text-[var(--color-navy)] mb-4">
            All Campaigns ({campaigns.length})
          </h2>
          <div className="flex flex-col gap-3">
            {campaigns.map((c) => (
              <div key={c.slug} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex items-center gap-4">
                <img src={c.image} alt={c.title} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-[var(--color-navy)] truncate">{c.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      style={{ backgroundColor: c.tagColor }}
                      className="text-white text-xs px-2 py-0.5 rounded font-semibold"
                    >
                      {c.tag}
                    </span>
                    <span className="text-xs text-[var(--color-muted)]">
                      ৳{c.raised.toLocaleString()} / ৳{c.goal.toLocaleString()}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleEdit(c)}
                    className="text-sm font-semibold text-[var(--color-primary)] border border-[var(--color-primary)] px-3 py-1.5 rounded-lg hover:bg-orange-50 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(c.slug)}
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