"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import {
  PayPalScriptProvider,
  PayPalButtons,
} from "@paypal/react-paypal-js";

const PRESET_AMOUNTS = [10, 25, 50, 100, 250];

// Campaign lookup from slug (mirrors campaign data across site)
const campaignMap: Record<string, { title: string; emoji: string; raised: number; goal: number }> = {
  "send-girl-school": { title: "Send a Girl to School for One Full Year", emoji: "🎓", raised: 300, goal: 391999 },
  "rescue-animals": { title: "Help Rescue Animals Get Emergency Medical Care", emoji: "🐾", raised: 0, goal: 292000 },
  "warm-meal-child": { title: "Provide a Warm Meal for a Child in Need", emoji: "🍽️", raised: 2000, goal: 192000 },
  "life-saving-surgery": { title: "Fund Life-Saving Surgery for Children", emoji: "🏥", raised: 15000, goal: 80000 },
  "plant-trees": { title: "Plant 10,000 Trees Across Urban Communities", emoji: "🌿", raised: 8500, goal: 25000 },
  "safe-shelters": { title: "Build Safe Shelters for Displaced Families", emoji: "🏠", raised: 32000, goal: 120000 },
  "general": { title: "General Donation — Fundorex", emoji: "❤️", raised: 0, goal: 1000000 },
};

type Gateway = "stripe" | "paypal" | "sslcommerz";

function StripeLogo() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-10 h-10 flex-shrink-0">
      <path fill="#635BFF" d="M10 0h28a10 10 0 0 1 10 10v28a10 10 0 0 1-10 10H10A10 10 0 0 1 0 38V10A10 10 0 0 1 10 0z"/>
      <path fill="#fff" d="M24.5 17c-1.3 0-2 .5-2 1.3 0 2.6 7 1.4 7 6.6 0 3.4-3 5.1-6.6 5.1a12 12 0 0 1-6.4-1.8v-3.4a10 10 0 0 0 6.4 2.4c1.3 0 2.2-.5 2.2-1.5 0-2.7-7-1.4-7-6.5 0-3.3 2.7-5 6.3-5 2 0 4.1.4 5.8 1.4v3.3C29.1 18 26.8 17 24.5 17z"/>
    </svg>
  );
}

function PayPalLogo() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-10 h-10 flex-shrink-0">
      <rect width="48" height="48" rx="10" fill="white" stroke="#e5e7eb" strokeWidth="1.5"/>
      <path fill="#003087" d="M12 10h9c4.5 0 7 2.8 6.2 7.3C26.2 22.1 23 25 18.3 25H15L13.5 34H9L12 10z"/>
      <path fill="#009CDE" d="M16 14h8c3.8 0 6 2.3 5.3 6.2C28.5 24.4 25.6 27 21.3 27H18L16.5 35H12.5L16 14z"/>
    </svg>
  );
}

function SSLCommerzLogo() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-10 h-10 flex-shrink-0">
      <rect width="48" height="48" rx="10" fill="white" stroke="#e5e7eb" strokeWidth="1.5"/>
      <path fill="#00A651" d="M24 7L9 13.5V24c0 8.5 6.5 16.4 15 18.5C33.5 40.4 40 32.5 40 24V13.5L24 7z"/>
      <rect x="17.5" y="22" width="13" height="10" rx="2" fill="white"/>
      <path d="M21 22v-2.5a3 3 0 0 1 6 0V22" stroke="white" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
    </svg>
  );
}

function DonatePage() {
  const params = useSearchParams();
  const router = useRouter();

  const slug = params.get("campaign") ?? "general";
  const urlTitle = params.get("title");
  const urlAmount = Number(params.get("amount")) || 0;

  const campaign = campaignMap[slug] ?? campaignMap["general"];
  const title = urlTitle ?? campaign.title;
  const pct = campaign.goal > 0 ? Math.min((campaign.raised / campaign.goal) * 100, 100) : 0;

  const [amount, setAmount] = useState<number>(urlAmount || 25);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [gateway, setGateway] = useState<Gateway>("stripe");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const finalAmount = customAmount ? Number(customAmount) : amount;

  const fmt = (n: number) =>
    n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

  // ── Stripe ──────────────────────────────────────────────────────────────────
  async function handleStripePay() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/payments/stripe/create-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: finalAmount, campaignTitle: title, campaignSlug: slug }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error ?? "Failed");
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
      setLoading(false);
    }
  }

  // ── SSLCommerz ───────────────────────────────────────────────────────────────
  async function handleSSLCommerzPay() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/payments/sslcommerz/init", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: finalAmount, campaignTitle: title, campaignSlug: slug }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error ?? "Failed");
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
      setLoading(false);
    }
  }

  function handlePayNow() {
    if (gateway === "stripe") handleStripePay();
    else if (gateway === "sslcommerz") handleSSLCommerzPay();
  }

  return (
    <>
      <Navbar />
      <main className="pt-16 md:pt-20 min-h-screen bg-[#F1F6F7]">
        <div className="max-w-2xl mx-auto px-4 py-12">

          {/* Campaign Info Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-[#FFF7ED] flex items-center justify-center text-3xl flex-shrink-0">
                {campaign.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-[#636E7E] font-medium uppercase tracking-wider mb-1">You are donating to</p>
                <h2 className="text-[#1B2D46] font-bold text-base leading-snug">{title}</h2>
              </div>
            </div>
            {campaign.goal > 0 && (
              <div className="mt-4">
                <div className="flex justify-between text-xs text-[#636E7E] mb-1">
                  <span>{fmt(campaign.raised)} raised</span>
                  <span>Goal: {fmt(campaign.goal)}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="h-2 rounded-full bg-[#F56A01]" style={{ width: `${pct}%` }} />
                </div>
              </div>
            )}
          </div>

          {/* Amount Selector */}
          <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
            <h3 className="font-bold text-[#1B2D46] mb-4">Donation Amount</h3>
            <div className="grid grid-cols-5 gap-2 mb-4">
              {PRESET_AMOUNTS.map((a) => (
                <button
                  key={a}
                  onClick={() => { setAmount(a); setCustomAmount(""); }}
                  className={`py-2.5 rounded-xl text-sm font-semibold transition-colors border-2 ${
                    finalAmount === a && !customAmount
                      ? "border-[#F56A01] bg-[#FFF7ED] text-[#F56A01]"
                      : "border-gray-100 text-[#636E7E] hover:border-[#F56A01] hover:text-[#F56A01]"
                  }`}
                >
                  ${a}
                </button>
              ))}
            </div>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#636E7E] font-semibold">$</span>
              <input
                type="number"
                min="1"
                placeholder="Custom amount"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                className="w-full pl-8 pr-4 py-3 border-2 border-gray-100 focus:border-[#F56A01] rounded-xl text-sm focus:outline-none transition-colors"
              />
            </div>
            <p className="text-center text-2xl font-bold text-[#1B2D46] mt-4">
              {fmt(finalAmount || 0)}
            </p>
          </div>

          {/* Payment Method */}
          <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
            <h3 className="font-bold text-[#1B2D46] mb-4">Select Payment Method</h3>
            <div className="flex flex-col gap-3">
              {(
                [
                  {
                    id: "stripe",
                    label: "Stripe",
                    sublabel: "Pay with Visa, Mastercard, or any credit / debit card",
                    logo: <StripeLogo />,
                  },
                  {
                    id: "paypal",
                    label: "PayPal",
                    sublabel: "Pay securely using your PayPal account",
                    logo: <PayPalLogo />,
                  },
                  {
                    id: "sslcommerz",
                    label: "SSLCommerz",
                    sublabel: "bKash, Nagad, Rocket, mobile banking & more",
                    logo: <SSLCommerzLogo />,
                  },
                ] as { id: Gateway; label: string; sublabel: string; logo: React.ReactNode }[]
              ).map((gw) => (
                <button
                  key={gw.id}
                  onClick={() => setGateway(gw.id)}
                  className={`flex items-center gap-4 px-5 py-4 rounded-xl border-2 transition-all text-left w-full ${
                    gateway === gw.id
                      ? "border-[#F56A01] bg-[#FFF7ED]"
                      : "border-gray-100 hover:border-[#F56A01]/50 bg-white"
                  }`}
                >
                  {gw.logo}
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-[#1B2D46] text-sm">{gw.label}</p>
                    <p className="text-xs text-[#636E7E] mt-0.5">{gw.sublabel}</p>
                  </div>
                  <span className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors ${
                    gateway === gw.id ? "border-[#F56A01] bg-[#F56A01]" : "border-gray-300"
                  }`}>
                    {gateway === gw.id && (
                      <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3">
                        <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3 mb-4">
              {error}
            </div>
          )}

          {/* PayPal Buttons (shown when PayPal is selected) */}
          {gateway === "paypal" && (
            <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
              <PayPalScriptProvider
                options={{
                  clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID ?? "",
                  currency: "USD",
                }}
              >
                <PayPalButtons
                  style={{ layout: "vertical", color: "blue", shape: "pill" }}
                  createOrder={async () => {
                    const res = await fetch("/api/payments/paypal/create-order", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ amount: finalAmount, campaignTitle: title }),
                    });
                    const data = await res.json();
                    return data.id;
                  }}
                  onApprove={async (data) => {
                    const res = await fetch("/api/payments/paypal/capture-order", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ orderId: data.orderID }),
                    });
                    const result = await res.json();
                    if (result.success) {
                      router.push(`/donate/success?provider=paypal&order_id=${data.orderID}`);
                    } else {
                      setError("PayPal payment failed. Please try again.");
                    }
                  }}
                  onError={() => setError("PayPal encountered an error. Please try again.")}
                />
              </PayPalScriptProvider>
            </div>
          )}

          {/* Pay Now button (Stripe & SSLCommerz) */}
          {gateway !== "paypal" && (
            <button
              onClick={handlePayNow}
              disabled={loading || !finalAmount || finalAmount < 1}
              className="w-full py-4 bg-[#F56A01] hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-2xl transition-colors text-base"
            >
              {loading
                ? "Redirecting..."
                : `Pay ${fmt(finalAmount || 0)} with ${gateway === "stripe" ? "Stripe" : "SSLCommerz"}`}
            </button>
          )}

          {/* Security note */}
          <p className="text-center text-[#636E7E] text-xs mt-4 flex items-center justify-center gap-1.5">
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-green-500">
              <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
            </svg>
            Secured by 256-bit SSL encryption
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function DonatePageWrapper() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F1F6F7] flex items-center justify-center text-[#636E7E]">Loading...</div>}>
      <DonatePage />
    </Suspense>
  );
}
