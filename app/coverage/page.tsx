import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CoverageMap from "@/components/home/CoverageMap";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// FOR SEO
export const metadata: Metadata = {
  title: "Global SMS Coverage",
  description:
    "Explore AE Telco's global messaging coverage, including direct operator connections and Tier-1 partner network reach across countries.",

  alternates: {
    canonical: "/coverage",
  },
};

const coverageTypes = [
  {
    title: "Direct operator connections",
    description:
      "Connectivity through direct relationships with mobile network operators.",
    color: "bg-brand-pink",
  },
  {
    title: "Tier-1 partner coverage",
    description: "Extended global reach through established network partners.",
    color: "bg-brand-plum",
  },
];

export default function CoveragePage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-brand-navy pt-24 text-white">
        {/* HERO */}
        <section className="px-6 py-20 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-brand-pink">
              Global coverage
            </p>

            <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
              <h1 className="max-w-3xl font-heading text-4xl font-semibold leading-tight md:text-6xl">
                Global connectivity.
                <span className="block text-brand-pink">Clear reach.</span>
              </h1>

              <p className="max-w-xl text-base leading-8 text-white/60">
                Explore our global connectivity footprint, combining direct
                operator connections with extended reach through Tier-1
                partners.
              </p>
            </div>
          </div>
        </section>

        {/* COVERAGE MAP */}
        <section className="bg-white px-6 py-20 text-brand-navy lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-pink">
                Explore our network
              </p>

              <h2 className="font-heading text-3xl font-semibold md:text-4xl">
                Discover our coverage.
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-500 md:text-base">
                Search for a country or select it directly on the map to explore
                the available connection information.
              </p>
            </div>

            <div className="overflow-hidden rounded-3xl bg-brand-navy p-4 shadow-xl md:p-8">
              <div className="mb-8 flex flex-wrap items-center justify-between gap-5">
                <div>
                  <p className="text-xs font-medium tracking-widest text-white/40">
                    NETWORK FOOTPRINT
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-white">
                    Connecting businesses worldwide
                  </h3>
                </div>

                <div className="flex flex-wrap gap-4">
                  {coverageTypes.map((type) => (
                    <div key={type.title} className="flex items-center gap-2">
                      <span className={`h-3 w-3 rounded-full ${type.color}`} />
                      <span className="text-xs text-white/70">
                        {type.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-2 md:p-5">
                <CoverageMap />
              </div>

              <p className="mt-5 text-xs leading-6 text-white/40">
                Illustrative preview — sample country data, not verified network
                coverage. Final availability is subject to confirmation.
              </p>
            </div>
          </div>
        </section>

        {/* CONNECTION MODELS */}
        <section className="px-6 py-24 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 max-w-2xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-brand-pink">
                Network reach
              </p>

              <h2 className="font-heading text-3xl font-semibold md:text-5xl">
                Two ways to connect.
              </h2>

              <p className="mt-5 text-base leading-8 text-white/60">
                Our network combines direct operator relationships with extended
                reach through Tier-1 partners.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {coverageTypes.map((type) => (
                <div
                  key={type.title}
                  className="rounded-3xl border border-white/10 bg-white/[0.04] p-8"
                >
                  <span
                    className={`mb-6 block h-1 w-12 rounded-full ${type.color}`}
                  />

                  <h3 className="font-heading text-xl font-semibold">
                    {type.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-white/60">
                    {type.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-brand-pink px-6 py-20 text-white lg:px-10">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-white/70">
                Let's connect
              </p>

              <h2 className="max-w-2xl font-heading text-3xl font-semibold md:text-4xl">
                Looking for global messaging connectivity?
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-white/80">
                Talk to our team about your network and coverage requirements.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-brand-navy transition hover:bg-brand-navy hover:text-white"
            >
              Talk to us
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
