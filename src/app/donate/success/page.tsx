import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import { Suspense } from "react";

const providerLabels: Record<string, string> = {
  stripe: "Stripe",
  paypal: "PayPal",
  sslcommerz: "SSLCommerz",
};

function SuccessContent({ searchParams }: { searchParams: Record<string, string> }) {
  const provider = searchParams.provider ?? "";
  const label = providerLabels[provider] ?? "your payment provider";

  return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      {/* Icon */}
      <div className="w-24 h-24 rounded-full bg-green-50 border-4 border-green-200 flex items-center justify-center mx-auto mb-6">
        <svg viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth={2.5} className="w-12 h-12">
          <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <h1 className="text-3xl font-bold text-[#1B2D46] mb-3">Thank You!</h1>
      <p className="text-[#636E7E] text-base mb-2">
        Your donation was successfully processed via <strong>{label}</strong>.
      </p>
      <p className="text-[#636E7E] text-sm mb-8">
        Your generosity makes a real difference in the lives of people who need it most.
        A confirmation will be sent to your email.
      </p>

      {/* Share */}
      <div className="bg-[#F1F6F7] rounded-2xl p-6 mb-8 text-left">
        <p className="font-semibold text-[#1B2D46] mb-1 text-sm">Spread the word 🙌</p>
        <p className="text-[#636E7E] text-xs mb-4">
          Sharing can inspire others to give too!
        </p>
        <div className="flex gap-3">
          {[
            {
              label: "Facebook",
              href: "https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Ffundorex.com%2Fdonations",
            },
            {
              label: "Twitter",
              href: "https://twitter.com/intent/tweet?text=I+just+donated+to+Fundorex!+Join+me+in+making+a+difference.+https%3A%2F%2Ffundorex.com%2Fdonations",
            },
            {
              label: "WhatsApp",
              href: "https://wa.me/?text=I+just+donated+to+Fundorex!+Join+me+in+making+a+difference.+https%3A%2F%2Ffundorex.com%2Fdonations",
            },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center py-2 bg-white border border-gray-200 hover:border-[#F56A01] hover:text-[#F56A01] text-[#636E7E] text-xs font-semibold rounded-xl transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <a
          href="/donations"
          className="flex-1 py-3 bg-[#1B2D46] hover:bg-[#F56A01] text-white font-semibold rounded-full transition-colors text-sm"
        >
          View All Campaigns
        </a>
        <a
          href="/"
          className="flex-1 py-3 border-2 border-[#1B2D46] text-[#1B2D46] hover:bg-[#1B2D46] hover:text-white font-semibold rounded-full transition-colors text-sm"
        >
          Back to Home
        </a>
      </div>
    </div>
  );
}

export default function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  return (
    <>
      <Navbar />
      <main className="pt-16 md:pt-20 min-h-screen bg-[#F1F6F7]">
        <Suspense fallback={<div className="py-20 text-center text-[#636E7E]">Loading...</div>}>
          <SuccessPageContent searchParams={searchParams} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

async function SuccessPageContent({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const sp = await searchParams;
  return <SuccessContent searchParams={sp} />;
}
