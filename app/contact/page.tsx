import Navbar from "@/components/layout/Navbar";
import ContactSection from "@/components/home/ContactSection";
import Footer from "@/components/layout/Footer";

export default function ContactPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-brand-navy text-white">
      <Navbar />
      <ContactSection />
      <Footer />
    </main>
  );
}
