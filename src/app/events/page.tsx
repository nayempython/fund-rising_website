"use client";

import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import PageBanner from "@/components/shared/PageBanner";
import EventsSection from "@/components/home/EventsSection";

export default function EventsPage() {
  return (
    <>
      <Navbar />
      <PageBanner
        title="Events"
        description="Join upcoming events and support campaigns"
      />
      <EventsSection />
      <Footer />
    </>
  );
}