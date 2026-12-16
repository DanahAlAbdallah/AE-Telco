import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import ContactSection from "@/components/home/ContactSection";
import Footer from "@/components/layout/Footer";

// FOR SEO
export const metadata: Metadata = {
  title: "Contact AE Telco",
  description:
    "Get in touch with AE Telco for telecom operator partnerships, wholesale messaging, business enquiries, and global connectivity solutions.",

  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-brand-navy text-white">
      <Navbar />
      <ContactSection />
      <Footer />
    </main>
  );
}
