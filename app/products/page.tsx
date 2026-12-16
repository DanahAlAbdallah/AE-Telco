import type { Metadata } from "next";
import { ArrowRight, Layers3 } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// FOR SEO
export const metadata: Metadata = {
  title: "Messaging & Telecom Products",
  description:
    "Discover AE Telco's A2P SMS, OTP, RCS Business Messaging, WhatsApp Business API, SMS reseller platform, and AE-SIM travel eSIM solutions.",

  alternates: {
    canonical: "/products",
  },
};

const productAreas = [
  {
    number: "01",
    label: "Product category",
    title: "First product area",
    description: "Product information and details will be introduced here.",
  },
  {
    number: "02",
    label: "Product category",
    title: "Second product area",
    description: "Product information and details will be introduced here.",
  },
];

export default function ProductsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-brand-navy text-white">
      <Navbar />

      {/* HERO */}
      <section className="relative px-6 pb-24 pt-40 lg:px-10 lg:pb-32 lg:pt-48">
        <div className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-brand-pink/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.3em] text-brand-pink">
            Our products
          </p>

          <h1 className="max-w-5xl font-heading text-5xl font-semibold leading-tight sm:text-6xl lg:text-7xl">
            Explore what's
            <span className="block text-brand-pink">possible.</span>
          </h1>

          <div className="mt-10 flex flex-col justify-between gap-8 border-t border-white/15 pt-8 sm:flex-row sm:items-end">
            <p className="max-w-xl text-base leading-8 text-white/60 md:text-lg">
              Discover the AE Telco product portfolio and find the information
              you need to explore the right opportunities for your business.
            </p>

            <a
              href="/contact"
              className="group inline-flex w-fit items-center gap-3 rounded-full bg-brand-pink px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-plum"
            >
              Make an inquiry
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
              Product portfolio
            </p>

            <h2 className="max-w-xl font-heading text-4xl font-semibold leading-tight md:text-5xl">
              The right place to
              <span className="text-brand-pink"> start exploring.</span>
            </h2>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-base leading-8 text-brand-navy/65 md:text-lg">
              Every product has its own purpose, features, and possibilities.
              Explore the portfolio to learn more about the available offerings.
            </p>

            <p className="mt-5 text-base leading-8 text-brand-navy/65 md:text-lg">
              Have a specific requirement? Get in touch with our team to discuss
              your inquiry.
            </p>
          </div>
        </div>
      </section>

      {/* PRODUCT SHOWCASE */}
      <section className="bg-brand-navy px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-brand-pink">
              Explore the portfolio
            </p>

            <h2 className="font-heading text-4xl font-semibold leading-tight md:text-5xl">
              Discover our
              <span className="text-brand-pink"> offerings.</span>
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {productAreas.map((product) => (
              <article
                key={product.number}
                className="group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-8 transition duration-300 hover:border-brand-pink/50 sm:p-10 lg:min-h-[440px]"
              >
                <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-pink/10 blur-[90px] transition duration-500 group-hover:bg-brand-pink/20" />

                <div className="relative flex items-center justify-between">
                  <span className="text-sm font-medium text-white/40">
                    {product.number}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-brand-pink/30 bg-brand-pink/10 text-brand-pink">
                    <Layers3 size={22} />
                  </div>
                </div>

                <div className="relative mt-16">
                  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-brand-pink">
                    {product.label}
                  </p>

                  <h3 className="mb-4 font-heading text-3xl font-semibold sm:text-4xl">
                    {product.title}
                  </h3>

                  <p className="max-w-md text-sm leading-7 text-white/50">
                    {product.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="bg-brand-pink px-6 py-20 text-white lg:px-10 lg:py-24">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-white/70">
              Have a question?
            </p>

            <h2 className="max-w-2xl font-heading text-4xl font-semibold leading-tight md:text-5xl">
              Let's find the right direction.
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-white/80">
              Tell us what you're looking for. We'd be happy to hear from you.
            </p>
          </div>

          <a
            href="/contact"
            className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-brand-navy transition hover:bg-brand-navy hover:text-white"
          >
            Contact us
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
