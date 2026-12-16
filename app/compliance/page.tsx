import type { Metadata } from "next";
import {
  ArrowRight,
  FileCheck2,
  ShieldCheck,
  ClipboardCheck,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// FOR SEO
export const metadata: Metadata = {
  title: "Messaging Compliance & Security",
  description:
    "Learn about AE Telco's messaging compliance approach, sender ID rules, traffic monitoring, anti-fraud controls, data protection, and abuse prevention.",

  alternates: {
    canonical: "/compliance",
  },
};
const complianceAreas = [
  {
    number: "01",
    icon: ShieldCheck,
    title: "Regulatory information",
    description:
      "Official regulatory information and relevant details will be presented here.",
  },
  {
    number: "02",
    icon: FileCheck2,
    title: "Policies and documentation",
    description:
      "Company policies and supporting documentation will be available here.",
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "Standards and requirements",
    description:
      "Relevant standards and compliance requirements will be introduced here.",
  },
];

export default function CompliancePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-brand-navy text-white">
      <Navbar />

      {/* HERO */}
      <section className="relative px-6 pb-24 pt-40 lg:px-10 lg:pb-32 lg:pt-48">
        <div className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-brand-pink/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.3em] text-brand-pink">
            Compliance & standards
          </p>

          <h1 className="max-w-5xl font-heading text-5xl font-semibold leading-tight sm:text-6xl lg:text-7xl">
            Transparency starts
            <span className="block text-brand-pink">with trust.</span>
          </h1>

          <div className="mt-10 flex flex-col justify-between gap-8 border-t border-white/15 pt-8 sm:flex-row sm:items-end">
            <p className="max-w-xl text-base leading-8 text-white/60 md:text-lg">
              Find information about AE Telco's compliance documentation,
              policies, and relevant standards.
            </p>

            <a
              href="/contact"
              className="group inline-flex w-fit items-center gap-3 rounded-full bg-brand-pink px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-plum"
            >
              Contact our team
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-[#F3F3F8] px-6 py-24 text-brand-navy lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-brand-pink">
              Our approach
            </p>

            <h2 className="max-w-xl font-heading text-4xl font-semibold leading-tight md:text-5xl">
              Clear information.
              <span className="text-brand-pink"> Greater confidence.</span>
            </h2>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-base leading-8 text-brand-navy/65 md:text-lg">
              Access to clear and accurate information helps businesses
              understand the policies, documentation, and requirements relevant
              to their work.
            </p>

            <p className="mt-5 text-base leading-8 text-brand-navy/65 md:text-lg">
              This section will bring together the official information provided
              by AE Telco.
            </p>
          </div>
        </div>
      </section>

      {/* COMPLIANCE AREAS */}
      <section className="bg-brand-navy px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-brand-pink">
              Information center
            </p>

            <h2 className="font-heading text-4xl font-semibold leading-tight md:text-5xl">
              Explore our
              <span className="text-brand-pink"> documentation.</span>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {complianceAreas.map((area) => {
              const Icon = area.icon;

              return (
                <article
                  key={area.number}
                  className="group rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-pink/50 hover:bg-white/[0.07] lg:p-9"
                >
                  <div className="mb-12 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-pink/10 text-brand-pink">
                      <Icon size={23} />
                    </div>

                    <span className="text-sm font-medium text-white/30">
                      {area.number}
                    </span>
                  </div>

                  <h3 className="mb-4 text-xl font-semibold">{area.title}</h3>

                  <p className="text-sm leading-7 text-white/50">
                    {area.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="bg-brand-pink px-6 py-20 text-white lg:px-10 lg:py-24">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-white/70">
              Need more information?
            </p>

            <h2 className="max-w-2xl font-heading text-4xl font-semibold leading-tight md:text-5xl">
              We're here to help.
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-white/80">
              Contact our team for questions about compliance and documentation.
            </p>
          </div>

          <a
            href="/contact"
            className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-brand-navy transition hover:bg-brand-navy hover:text-white"
          >
            Get in touch
            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
