import type { Metadata } from "next";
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

// FOR SEO
export const metadata: Metadata = {
  title: "Global Messaging & SMS Solutions",
  description:
    "Discover AE Telco's global messaging solutions, including A2P SMS, OTP, RCS Business Messaging, WhatsApp Business, and global connectivity.",

  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main className="pt-24 min-h-screen overflow-x-clip bg-brand-navy text-white">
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
