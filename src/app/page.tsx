import Navbar from "@/components/home/Navbar";
import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import CausesSection from "@/components/home/CausesSection";
import ImpactAreasSection from "@/components/home/ImpactAreasSection";
import EventsSection from "@/components/home/EventsSection";
import ImpactChartSection from "@/components/home/ImpactChartSection";
import GallerySection from "@/components/home/GallerySection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import BlogSection from "@/components/home/BlogSection";
import CtaSection from "@/components/home/CtaSection";
import Footer from "@/components/home/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="pt-16 md:pt-20">
        <HeroSection />
        <StatsSection />
        <CausesSection />
        <ImpactAreasSection />
        <EventsSection />
        <ImpactChartSection />
        <GallerySection />
        <TestimonialsSection />
        <BlogSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
