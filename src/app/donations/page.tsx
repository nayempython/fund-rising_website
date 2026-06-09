"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import PageBanner from "@/components/shared/PageBanner";
import useCurrentUser from "@/firebase/useCurrentUser";

interface Campaign {
  slug: string;
  title: string;
  raised: number;
  goal: number;
  donations: number;
  image: string;
}

export default function DonationsPage() {
  const { user } = useCurrentUser();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loadingCampaigns, setLoadingCampaigns] = useState(true);
  const [processing, setProcessing] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCampaigns() {
      try {
        const res = await fetch("/api/campaigns");
        const data = await res.json();

        if (Array.isArray(data)) {
          setCampaigns(data);
        } else if (Array.isArray(data.campaigns)) {
          setCampaigns(data.campaigns);
        } else {
          setCampaigns([]);
        }
      } catch (err) {
        console.error("Campaign fetch error:", err);
        setCampaigns([]);
      } finally {
        setLoadingCampaigns(false);
      }
    }

    fetchCampaigns();
  }, []);

  const handleDonate = async (
    campaignSlug: string,
    campaignTitle: string,
    amount: number
  ) => {
    if (!user) {
      alert("Please log in to donate");
      return;
    }

    setProcessing(campaignSlug);

    try {
      const res = await fetch("/api/payments/stripe/create-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          campaignSlug,
          campaignTitle,
          amount,
          userId: user.uid,
          email: user.email,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || data.message || "Payment initialization failed");
        return;
      }

      if (!data.url) {
        alert("Stripe checkout URL not found");
        return;
      }

      window.location.href = data.url;
    } catch (err) {
      console.error("Stripe checkout error:", err);
      alert("Payment failed. Try again.");
    } finally {
      setProcessing(null);
    }
  };

  return (
    <>
      <Navbar />

      <PageBanner
        title="Donations"
        description="Support campaigns and make a difference"
      />

      <div className="max-w-7xl mx-auto px-4 py-12">
        {loadingCampaigns ? (
          <p className="text-center text-[var(--color-muted)]">
            Loading campaigns...
          </p>
        ) : campaigns.length === 0 ? (
          <p className="text-center text-[var(--color-muted)]">
            No campaigns available
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {campaigns.map((campaign) => (
              <div
                key={campaign.slug}
                className="bg-white shadow-lg rounded-xl overflow-hidden"
              >
                <img
                  src={campaign.image || "/default-campaign.jpg"}
                  alt={campaign.title}
                  className="w-full h-48 object-cover"
                />

                <div className="p-4">
                  <h3 className="text-lg font-bold">{campaign.title}</h3>

                  <p className="text-[var(--color-muted)] mt-1">
                    Raised: ${campaign.raised} / ${campaign.goal} (
                    {campaign.donations} donations)
                  </p>

                  <button
                    onClick={() =>
                      handleDonate(campaign.slug, campaign.title, 50)
                    }
                    disabled={processing === campaign.slug}
                    className="mt-4 w-full py-2 bg-[var(--color-primary)] text-white rounded hover:opacity-90 transition disabled:opacity-60"
                  >
                    {processing === campaign.slug
                      ? "Redirecting..."
                      : "Donate $50"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}