"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Globe2,
  Lightbulb,
  Network,
  Users,
  BriefcaseBusiness,
  Mail,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const reasons = [
  {
    icon: Globe2,
    title: "Think globally",
    description:
      "Be part of an industry that connects businesses and people across borders.",
  },
  {
    icon: Lightbulb,
    title: "Explore new ideas",
    description:
      "Work in a technology-driven field where communication keeps evolving.",
  },
  {
    icon: Network,
    title: "Build connections",
    description:
      "Contribute to solutions that bring businesses and communication networks together.",
  },
];

export default function CareersPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen overflow-hidden bg-brand-navy text-white">
        {/* HERO */}
        <section className="relative px-5 pb-24 pt-36 sm:px-8 lg:px-16 lg:pb-32 lg:pt-44">
          <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-brand-pink/10 blur-[120px]" />

          <div className="relative mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-4xl"
            >
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-pink/30 bg-brand-pink/10 px-4 py-2 text-sm text-brand-pink">
                <span className="h-2 w-2 rounded-full bg-brand-pink" />
                Careers at AE Telco
              </span>

              <h1 className="text-5xl font-semibold leading-[1.1] tracking-tight sm:text-6xl lg:text-8xl">
                Build what's
                <span className="block text-brand-pink">next with us.</span>
              </h1>

              <p className="mt-8 max-w-2xl text-base leading-8 text-white/60 sm:text-lg">
                We're part of a world that never stops communicating. Explore
                opportunities to contribute to the future of global
                telecommunications.
              </p>

              <Link
                href="#opportunities"
                className="mt-10 inline-flex items-center gap-3 rounded-full bg-brand-pink px-7 py-4 font-semibold text-white transition hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-pink/20"
              >
                Explore opportunities
                <ArrowRight size={18} />
              </Link>
            </motion.div>

            {/* DECORATIVE NETWORK VISUAL */}
            <div className="pointer-events-none absolute -right-10 top-1/2 hidden -translate-y-1/2 lg:block">
              <div className="relative flex h-80 w-80 items-center justify-center rounded-full border border-white/10">
                <div className="absolute h-64 w-64 rounded-full border border-brand-pink/20" />
                <div className="absolute h-44 w-44 rounded-full border border-white/10" />
                <div className="absolute h-24 w-24 rounded-full bg-brand-pink/20 blur-xl" />
                <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-brand-pink/40 bg-brand-pink/10 text-brand-pink">
                  <Network size={36} />
                </div>
                <span className="absolute right-12 top-12 h-3 w-3 rounded-full bg-brand-pink shadow-[0_0_20px_#E73476]" />
                <span className="absolute bottom-16 left-10 h-2 w-2 rounded-full bg-white" />
                <span className="absolute left-16 top-16 h-2 w-2 rounded-full bg-brand-pink" />
              </div>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="border-y border-white/10 bg-white/[0.03] px-5 py-20 sm:px-8 lg:px-16 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-brand-pink">
                More than a workplace
              </p>
              <h2 className="text-3xl font-semibold leading-tight sm:text-5xl">
                Be part of something
                <span className="text-brand-pink"> connected.</span>
              </h2>
            </div>

            <p className="text-base leading-8 text-white/60 sm:text-lg">
              At AE Telco, our work revolves around global messaging,
              telecommunications, and the connections that make modern business
              possible. We're always interested in meeting people who are
              curious about technology and communication.
            </p>
          </div>
        </section>

        {/* WHY JOIN */}
        <section className="px-5 py-24 sm:px-8 lg:px-16 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 max-w-2xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-brand-pink">
                Why AE Telco
              </p>
              <h2 className="text-3xl font-semibold sm:text-5xl">
                Work on connections that matter.
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {reasons.map((reason, index) => {
                const Icon = reason.icon;

                return (
                  <motion.div
                    key={reason.title}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.12 }}
                    className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition duration-300 hover:-translate-y-2 hover:border-brand-pink/40 hover:bg-white/[0.06]"
                  >
                    <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-pink/10 text-brand-pink transition group-hover:bg-brand-pink group-hover:text-white">
                      <Icon size={27} />
                    </div>

                    <h3 className="mb-4 text-xl font-semibold">
                      {reason.title}
                    </h3>

                    <p className="leading-7 text-white/55">
                      {reason.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* OPEN POSITIONS */}
        <section
          id="opportunities"
          className="px-5 pb-24 sm:px-8 lg:px-16 lg:pb-32"
        >
          <div className="mx-auto max-w-7xl">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 sm:p-12 lg:p-16">
              <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-brand-pink">
                    Opportunities
                  </p>

                  <h2 className="text-3xl font-semibold sm:text-5xl">
                    Find your next opportunity.
                  </h2>

                  <p className="mt-5 max-w-xl leading-8 text-white/55">
                    There are currently no published vacancies. Check back soon
                    for future opportunities to join the AE Telco team.
                  </p>
                </div>

                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-brand-pink/10 text-brand-pink">
                  <BriefcaseBusiness size={36} />
                </div>
              </div>

              <div className="my-10 h-px bg-white/10" />

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-xl font-semibold">
                    Don't see the right role?
                  </h3>
                  <p className="mt-2 text-sm text-white/50">
                    We'd still love to hear from you.
                  </p>
                </div>

                <a
                  href="mailto:hr@aetelco.com"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-brand-pink px-7 py-4 font-semibold text-white transition hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-pink/20"
                >
                  <Mail size={18} />
                  Get in touch
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="px-5 pb-24 sm:px-8 lg:px-16 lg:pb-28">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-brand-pink px-7 py-16 text-center sm:px-12 lg:py-20">
            <Users className="mx-auto mb-6" size={38} />
            <h2 className="text-3xl font-semibold sm:text-5xl">
              Let's build connections together.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-white/80">
              Interested in what we're building? Get in touch and start a
              conversation with our team.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-brand-navy transition hover:-translate-y-1"
            >
              Contact us
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
