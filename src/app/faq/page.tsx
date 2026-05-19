"use client";

import { useState } from "react";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import PageBanner from "@/components/shared/PageBanner";
import CtaSection from "@/components/home/CtaSection";

const faqs = [
  {
    category: "Donations",
    items: [
      {
        q: "How do I make a donation?",
        a: "Simply browse our active campaigns, choose a cause you care about, and click 'Donate Now'. You can donate as a guest or create an account to track your giving history.",
      },
      {
        q: "Is my donation tax-deductible?",
        a: "Yes. Fundorex is a registered non-profit organisation. All eligible donations are tax-deductible. You will receive a receipt via email after your donation is processed.",
      },
      {
        q: "Can I set up a recurring monthly donation?",
        a: "Absolutely. During checkout you can select a monthly giving option. You can adjust or cancel your recurring donation at any time from your account dashboard.",
      },
      {
        q: "What payment methods are accepted?",
        a: "We accept all major credit/debit cards, PayPal, and bank transfers. All transactions are encrypted and processed securely.",
      },
    ],
  },
  {
    category: "Campaigns",
    items: [
      {
        q: "How do I start a fundraising campaign?",
        a: "Click the 'Campaign' button in the navigation bar, fill in your campaign details, set a goal, and submit for review. Our team verifies campaigns within 24–48 hours.",
      },
      {
        q: "What percentage of donations goes to the cause?",
        a: "We keep platform fees to a minimum — 95% of every donation goes directly to the campaign beneficiary. The remaining 5% covers payment processing and operational costs.",
      },
      {
        q: "What happens if a campaign doesn't reach its goal?",
        a: "We use a keep-what-you-raise model. Campaign organisers receive all funds raised, even if the target isn't met. Donors are notified of the final outcome.",
      },
    ],
  },
  {
    category: "Volunteering",
    items: [
      {
        q: "How can I volunteer with Fundorex?",
        a: "Visit our Community page and click 'Become A Volunteer'. Fill in the form with your skills and availability. Our team will match you with suitable opportunities.",
      },
      {
        q: "Do I need special skills to volunteer?",
        a: "Not at all. We welcome volunteers of all backgrounds — from event helpers and drivers to graphic designers and social media advocates. There's a role for everyone.",
      },
    ],
  },
  {
    category: "Security & Privacy",
    items: [
      {
        q: "Is my personal information safe?",
        a: "Yes. We use industry-standard SSL encryption and never share or sell your personal data to third parties. Read our full Privacy Policy for details.",
      },
      {
        q: "How do you verify campaigns are legitimate?",
        a: "Every campaign undergoes a manual review process. We verify the identity of campaign creators and cross-check supporting documentation before approving any campaign.",
      },
    ],
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-[#F1F6F7] transition-colors"
      >
        <span className="font-semibold text-[#1B2D46] text-sm pr-4">{q}</span>
        <span
          className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors"
          style={{ backgroundColor: open ? "#F56A01" : "#F1F6F7", color: open ? "white" : "#1B2D46" }}
        >
          {open ? "−" : "+"}
        </span>
      </button>
      {open && (
        <div className="px-6 pb-5 pt-0">
          <p className="text-[#636E7E] text-sm leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function FaqPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16 md:pt-20">
        <PageBanner
          title="Frequently Asked Questions"
          subtitle="Find answers to the most common questions about donating, volunteering, and running campaigns."
          breadcrumbs={["FAQ"]}
        />

        <section className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            {faqs.map((group) => (
              <div key={group.category} className="mb-10">
                <h2 className="text-lg font-bold text-[#1B2D46] mb-4 flex items-center gap-2">
                  <span className="w-1 h-5 bg-[#F56A01] rounded-full inline-block" />
                  {group.category}
                </h2>
                <div className="space-y-3">
                  {group.items.map((item) => (
                    <FaqItem key={item.q} q={item.q} a={item.a} />
                  ))}
                </div>
              </div>
            ))}

            {/* Still have questions? */}
            <div className="mt-12 bg-[#F1F6F7] rounded-2xl p-8 text-center">
              <p className="text-2xl mb-2">🤔</p>
              <h3 className="font-bold text-[#1B2D46] text-lg mb-2">Still have questions?</h3>
              <p className="text-[#636E7E] text-sm mb-5">
                Our support team is happy to help you with anything not covered above.
              </p>
              <a
                href="/contact"
                className="inline-flex px-6 py-2.5 bg-[#F56A01] hover:bg-orange-600 text-white text-sm font-semibold rounded-full transition-colors"
              >
                Contact Us
              </a>
            </div>
          </div>
        </section>

        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
