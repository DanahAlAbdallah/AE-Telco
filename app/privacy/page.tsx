import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ShieldCheck } from "lucide-react";

// FOR SEO
export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read AE Telco's Privacy Policy to learn how personal information is collected, used, protected, and managed.",

  alternates: {
    canonical: "/privacy",
  },
};
const sections = [
  {
    title: "1. Introduction",
    description:
      "This section will explain who operates the AE Telco website, the purpose of this Privacy Policy, and who it applies to.",
  },
  {
    title: "2. Information We Collect",
    description:
      "This section will identify the personal and business information collected through website forms, enquiries, and other interactions.",
  },
  {
    title: "3. How We Use Your Information",
    description:
      "This section will explain the purposes for which collected information may be used, including responding to enquiries and providing requested services.",
  },
  {
    title: "4. Sharing of Information",
    description:
      "This section will explain whether and under what circumstances information may be shared with service providers, partners, or other third parties.",
  },
  {
    title: "5. Data Security and Retention",
    description:
      "This section will describe the company's data protection practices and how long personal information is retained.",
  },
  {
    title: "6. Your Privacy Rights",
    description:
      "This section will outline applicable privacy rights and how individuals can exercise them.",
  },
  {
    title: "7. Cookies and Tracking",
    description:
      "This section will explain the use of cookies, analytics, and other tracking technologies on the website.",
  },
  {
    title: "8. Contact Us",
    description:
      "This section will provide the appropriate contact details for privacy-related questions and requests.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-brand-navy px-5 pb-24 pt-36 text-white sm:px-8 lg:px-16">
        <div className="mx-auto max-w-5xl">
          {/* HEADER */}
          <div className="mb-16 max-w-3xl">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-pink/10 text-brand-pink">
              <ShieldCheck size={30} />
            </div>

            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-brand-pink">
              Legal information
            </p>

            <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
              Privacy <span className="text-brand-pink">Policy.</span>
            </h1>

            <p className="mt-6 leading-8 text-white/60 sm:text-lg">
              Your privacy matters. This page will explain how AE Telco handles
              personal information when you visit our website or contact our
              team.
            </p>

            <p className="mt-5 text-sm text-white/40">
              Official policy content pending company approval.
            </p>
          </div>

          {/* DRAFT NOTICE */}
          <div className="mb-10 rounded-2xl border border-brand-pink/30 bg-brand-pink/5 p-6">
            <p className="text-sm leading-7 text-white/70">
              <span className="font-semibold text-brand-pink">
                Draft layout:
              </span>{" "}
              The descriptions below are placeholders, not AE Telco's final
              privacy commitments. Official legal wording must be supplied and
              approved by the company before publication.
            </p>
          </div>

          {/* POLICY SECTIONS */}
          <div className="space-y-4">
            {sections.map((section) => (
              <section
                key={section.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-brand-pink/30 sm:p-8"
              >
                <h2 className="text-lg font-semibold sm:text-xl">
                  {section.title}
                </h2>

                <p className="mt-4 text-sm leading-7 text-white/50 sm:text-base">
                  {section.description}
                </p>
              </section>
            ))}
          </div>

          {/* FOOTNOTE */}
          <div className="mt-12 border-t border-white/10 pt-8">
            <p className="text-sm leading-7 text-white/40">
              For privacy-related enquiries, please contact the appropriate AE
              Telco representative once the official contact details have been
              confirmed.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
