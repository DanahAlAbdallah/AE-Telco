import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import TrustSection from "@/components/home/TrustSection";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-brand-navy text-white">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <TrustSection />
    </main>
  );
}
