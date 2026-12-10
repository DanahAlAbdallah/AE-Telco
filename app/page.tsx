import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import TrustSection from "@/components/home/TrustSection";
import AudienceSection from "@/components/home/AudienceSection";
import NetworkSection from "@/components/home/NetworkSection";
import CoverageSection from "@/components/home/CoverageSection";
import ProductsSection from "@/components/home/ProductsSection";
import ContactSection from "@/components/home/ContactSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="pt-24 min-h-screen overflow-hidden bg-brand-navy text-white">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <TrustSection />
      <AudienceSection />
      <CoverageSection />
      <ProductsSection />
      <NetworkSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
