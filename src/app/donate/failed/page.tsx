import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import { Suspense } from "react";

async function FailedContent({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const sp = await searchParams;
  const reason = sp.reason === "cancelled" ? "cancelled" : "failed";

  return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      {/* Icon */}
      <div className="w-24 h-24 rounded-full bg-red-50 border-4 border-red-200 flex items-center justify-center mx-auto mb-6">
        <svg viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth={2.5} className="w-12 h-12">
          <line x1="18" y1="6" x2="6" y2="18" strokeLinecap="round" />
          <line x1="6" y1="6" x2="18" y2="18" strokeLinecap="round" />
        </svg>
      </div>

      <h1 className="text-3xl font-bold text-[#1B2D46] mb-3">
        Payment {reason === "cancelled" ? "Cancelled" : "Failed"}
      </h1>
      <p className="text-[#636E7E] text-base mb-2">
        {reason === "cancelled"
          ? "You cancelled the payment. No charge was made."
          : "Your payment could not be processed. No charge was made."}
      </p>
      <p className="text-[#636E7E] text-sm mb-8">
        Please try again or choose a different payment method. If the problem
        persists, contact our support team.
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        <a
          href="/donate"
          className="flex-1 py-3 bg-[#F56A01] hover:bg-orange-600 text-white font-semibold rounded-full transition-colors text-sm"
        >
          Try Again
        </a>
        <a
          href="/contact"
          className="flex-1 py-3 border-2 border-[#1B2D46] text-[#1B2D46] hover:bg-[#1B2D46] hover:text-white font-semibold rounded-full transition-colors text-sm"
        >
          Contact Support
        </a>
      </div>
    </div>
  );
}

export default function FailedPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  return (
    <>
      <Navbar />
      <main className="pt-16 md:pt-20 min-h-screen bg-[#F1F6F7]">
        <Suspense fallback={<div className="py-20 text-center text-[#636E7E]">Loading...</div>}>
          <FailedContent searchParams={searchParams} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
