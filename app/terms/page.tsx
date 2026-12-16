import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { FileText } from "lucide-react";

// FOR SEO
export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Review the terms and conditions governing access to and use of AE Telco's website and telecommunications services.",

  alternates: {
    canonical: "/terms",
  },
};

const sections = [
  {
    title: "1. Introduction",
    description:
      "This section will identify the website owner, explain the purpose of these Terms of Use, and define who they apply to.",
  },
  {
    title: "2. Website Use",
    description:
      "This section will explain the conditions for accessing and using the AE Telco website and its content.",
  },
  {
    title: "3. Intellectual Property",
    description:
      "This section will clarify ownership and permitted use of website content, branding, graphics, and other materials.",
  },
  {
    title: "4. Website Information",
    description:
      "This section will explain the status of information published on the website and how visitors should use it.",
  },
  {
    title: "5. Enquiries and Communications",
    description:
      "This section will describe the terms relevant to submitting enquiries and communicating with AE Telco through the website.",
  },
  {
    title: "6. Third-Party Links",
    description:
      "This section will explain how external websites and third-party services linked from the website are treated.",
  },
  {
    title: "7. Limitation of Liability",
    description:
      "This section will contain the company's approved wording concerning liability and website availability.",
  },
  {
    title: "8. Changes to These Terms",
    description:
      "This section will explain how updates to the Terms of Use will be communicated.",
  },
  {
    title: "9. Governing Law",
    description:
      "This section will identify the applicable governing law and jurisdiction, as confirmed by the company's legal team.",
  },
  {
    title: "10. Contact",
    description:
      "This section will provide the appropriate contact details for questions about these Terms.",
  },
];

export default function TermsPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-brand-navy px-5 pb-24 pt-36 text-white sm:px-8 lg:px-16">
        <div className="mx-auto max-w-5xl">
          {/* HEADER */}
          <div className="mb-16 max-w-3xl">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-pink/10 text-brand-pink">
              <FileText size={30} />
            </div>

            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-brand-pink">
              Legal information
            </p>

            <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
              Terms of <span className="text-brand-pink">Use.</span>
            </h1>

            <p className="mt-6 leading-8 text-white/60 sm:text-lg">
              These terms will explain the conditions that apply when accessing
              and using the AE Telco website.
            </p>

            <p className="mt-5 text-sm text-white/40">
              Official terms pending company approval.
            </p>
          </div>

          {/* DRAFT NOTICE */}
          <div className="mb-10 rounded-2xl border border-brand-pink/30 bg-brand-pink/5 p-6">
            <p className="text-sm leading-7 text-white/70">
              <span className="font-semibold text-brand-pink">
                Draft layout:
              </span>{" "}
              The descriptions below are placeholders, not final contractual
              terms. Official legal wording must be supplied and approved by the
              company before publication.
            </p>
          </div>

          {/* TERMS SECTIONS */}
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
              For questions about these terms, please contact the appropriate AE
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
