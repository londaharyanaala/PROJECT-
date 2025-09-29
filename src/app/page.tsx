import Header from "@/components/layout/header";
import HeroSection from "@/components/sections/hero-section";
import EventsSection from "@/components/sections/events-section";
import FeatureSection from "@/components/sections/feature-section";
import ContactSection from "@/components/sections/contact-section";
import Footer from "@/components/layout/footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <EventsSection />
        <FeatureSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
