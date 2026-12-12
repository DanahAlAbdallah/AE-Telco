"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Globe2,
  MapPin,
  Network,
  Users,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

const milestones = [
  {
    number: "01",
    title: "The beginning",
    description: "Add the company's founding story and first milestone here.",
  },
  {
    number: "02",
    title: "Building connections",
    description: "Add an important company development or achievement here.",
  },
  {
    number: "03",
    title: "Growing globally",
    description: "Add the company's latest milestone here.",
  },
];

const team = [
  { name: "Team member", role: "Position / Role" },
  { name: "Team member", role: "Position / Role" },
  { name: "Team member", role: "Position / Role" },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="overflow-hidden bg-brand-navy text-white">
        {/* HERO */}
        <section className="relative flex min-h-[90vh] items-center overflow-hidden px-6 pb-24 pt-36 lg:px-10">
          {/* Background details */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-40 top-10 h-[500px] w-[500px] rounded-full bg-brand-plum/20 blur-[120px]" />
            <div className="absolute -bottom-40 -left-20 h-[400px] w-[400px] rounded-full bg-brand-pink/10 blur-[100px]" />

            <div
              className="absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
                backgroundSize: "75px 75px",
              }}
            />
          </div>

          <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div initial="hidden" animate="visible" variants={fadeUp}>
              <p className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-brand-pink">
                <span className="h-px w-8 bg-brand-pink" />
                About AE Telco
              </p>

              <h1 className="max-w-3xl font-heading text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl">
                More than
                <span className="block text-brand-pink">connectivity.</span>
                <span className="block">We're building</span>
                <span className="block">connections.</span>
              </h1>

              <p className="mt-8 max-w-lg text-base leading-8 text-white/55 md:text-lg">
                Discover the people, ideas, and ambition behind AE Telco.
                {/* Replace this introduction with approved company wording. */}
              </p>

              <a
                href="#our-story"
                className="mt-10 inline-flex items-center gap-3 text-sm font-semibold text-white transition hover:text-brand-pink"
              >
                Discover our story
                <ArrowDown size={17} />
              </a>
            </motion.div>

            {/* Animated network visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
              className="relative mx-auto flex aspect-square w-full max-w-[520px] items-center justify-center"
            >
              <div className="absolute h-[85%] w-[85%] animate-[spin_35s_linear_infinite] rounded-full border border-white/10" />
              <div className="absolute h-[65%] w-[65%] animate-[spin_25s_linear_infinite_reverse] rounded-full border border-brand-pink/30" />
              <div className="absolute h-[45%] w-[45%] rounded-full border border-white/10" />

              <div className="absolute h-64 w-64 rounded-full bg-brand-pink/20 blur-[75px]" />

              <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-brand-pink/40 bg-brand-plum/30 shadow-[0_0_80px_rgba(231,52,118,0.25)] backdrop-blur-xl md:h-48 md:w-48">
                <Network
                  size={65}
                  strokeWidth={1}
                  className="text-brand-pink"
                />
              </div>

              {[
                { top: "12%", left: "48%" },
                { top: "48%", left: "90%" },
                { top: "83%", left: "30%" },
                { top: "25%", left: "8%" },
                { top: "75%", left: "78%" },
              ].map((point, index) => (
                <motion.span
                  key={index}
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.5,
                  }}
                  className="absolute h-3 w-3 rounded-full bg-brand-pink shadow-[0_0_20px_#E73476]"
                  style={{ top: point.top, left: point.left }}
                />
              ))}

              <span className="absolute bottom-[10%] left-[8%] text-[10px] tracking-[0.3em] text-white/30">
                CONNECTING THE WORLD
              </span>
            </motion.div>
          </div>
        </section>

        {/* STORY */}
        <section
          id="our-story"
          className="bg-[#F3F3F8] px-6 py-28 text-brand-navy lg:px-10 lg:py-36"
        >
          <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:gap-24">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-brand-pink">
                Our story
              </p>

              <h2 className="font-heading text-4xl font-semibold leading-tight md:text-6xl">
                Built around
                <span className="block text-brand-plum">a simple idea.</span>
              </h2>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="flex flex-col justify-center"
            >
              <p className="text-lg leading-9 text-brand-navy/70">
                This is where AE Telco's story will come to life. Share how the
                company started, the challenges it set out to solve, and the
                vision that continues to guide its work.
              </p>

              <p className="mt-6 text-sm leading-8 text-brand-navy/50">
                Placeholder content — replace with the approved company story
                from Ali before publishing.
              </p>

              <div className="mt-10 flex items-center gap-4 border-t border-brand-navy/10 pt-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-pink/10 text-brand-pink">
                  <Globe2 size={23} />
                </div>
                <div>
                  <p className="font-semibold">A global perspective</p>
                  <p className="mt-1 text-sm text-brand-navy/50">
                    Built on connection and collaboration.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* TIMELINE */}
        <section className="bg-brand-navy px-6 py-28 lg:px-10 lg:py-36">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="mb-16 max-w-2xl"
            >
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-brand-pink">
                Our journey
              </p>

              <h2 className="font-heading text-4xl font-semibold md:text-6xl">
                Every connection
                <span className="block text-brand-pink">has a beginning.</span>
              </h2>

              <p className="mt-6 text-base leading-8 text-white/50">
                A look at the milestones that have shaped our journey.
              </p>
            </motion.div>

            <div className="relative grid gap-10 md:grid-cols-3 md:gap-8">
              <div className="absolute left-0 right-0 top-5 hidden h-px bg-white/15 md:block" />

              {milestones.map((item, index) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="relative"
                >
                  <div className="relative z-10 mb-8 flex h-10 w-10 items-center justify-center rounded-full border border-brand-pink bg-brand-navy text-xs font-semibold text-brand-pink">
                    {item.number}
                  </div>

                  <p className="text-xs font-semibold uppercase tracking-widest text-brand-pink">
                    Milestone {item.number}
                  </p>

                  <h3 className="mt-3 font-heading text-2xl font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-4 max-w-sm text-sm leading-7 text-white/50">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <p className="mt-14 text-xs text-white/30">
              Timeline placeholders — add verified dates and milestones when the
              company information is available.
            </p>
          </div>
        </section>

        {/* GLOBAL PRESENCE */}
        <section className="relative overflow-hidden bg-[#F3F3F8] px-6 py-28 text-brand-navy lg:px-10 lg:py-36">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-16 lg:grid-cols-2">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-brand-pink">
                  Our presence
                </p>

                <h2 className="font-heading text-4xl font-semibold leading-tight md:text-6xl">
                  Two cities.
                  <span className="block text-brand-plum">
                    One global vision.
                  </span>
                </h2>

                <p className="mt-7 max-w-lg text-base leading-8 text-brand-navy/60">
                  With offices in London and Beirut, AE Telco brings together
                  different perspectives and experiences.
                </p>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="relative"
              >
                <div className="absolute left-[10%] right-[10%] top-1/2 h-px bg-brand-pink/50" />

                <div className="grid grid-cols-2 gap-5">
                  <div className="relative rounded-3xl bg-brand-navy p-7 text-white md:p-10">
                    <MapPin className="mb-12 text-brand-pink" size={28} />
                    <p className="text-xs uppercase tracking-widest text-white/40">
                      United Kingdom
                    </p>
                    <h3 className="mt-2 font-heading text-2xl font-semibold md:text-3xl">
                      London
                    </h3>
                  </div>

                  <div className="relative rounded-3xl bg-brand-plum p-7 text-white md:p-10">
                    <MapPin className="mb-12 text-white" size={28} />
                    <p className="text-xs uppercase tracking-widest text-white/50">
                      Lebanon
                    </p>
                    <h3 className="mt-2 font-heading text-2xl font-semibold md:text-3xl">
                      Beirut
                    </h3>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-brand-navy/10 p-5">
                  <p className="text-sm text-brand-navy/60">
                    Two locations, working together across a connected world.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* TEAM */}
        <section className="bg-brand-navy px-6 py-28 lg:px-10 lg:py-36">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
            >
              <div>
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-brand-pink">
                  Our people
                </p>

                <h2 className="font-heading text-4xl font-semibold md:text-6xl">
                  The people
                  <span className="block text-brand-pink">
                    behind the network.
                  </span>
                </h2>
              </div>

              <p className="max-w-sm text-sm leading-7 text-white/50">
                Meet the people whose expertise and collaboration help bring our
                work to life.
              </p>
            </motion.div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((person, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                  className="group"
                >
                  <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-brand-plum/50 to-white/[0.03]">
                    <Users
                      size={55}
                      strokeWidth={1}
                      className="text-white/25 transition duration-500 group-hover:scale-110 group-hover:text-brand-pink"
                    />
                    <span className="absolute bottom-5 left-5 text-xs uppercase tracking-widest text-white/30">
                      Portrait placeholder
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg font-semibold">
                    {person.name}
                  </h3>
                  <p className="mt-1 text-sm text-white/45">{person.role}</p>
                </motion.div>
              ))}
            </div>

            <p className="mt-8 text-xs text-white/30">
              Team placeholders — replace with approved names, roles, and
              photographs.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-brand-pink px-6 py-24 text-white lg:px-10 lg:py-32">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row md:items-center"
          >
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-white/70">
                What's next?
              </p>

              <h2 className="max-w-3xl font-heading text-4xl font-semibold leading-tight md:text-6xl">
                Let's build what's next, together.
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-white/80">
                Have a project in mind? We'd love to hear from you.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-semibold text-brand-navy transition hover:bg-brand-navy hover:text-white"
            >
              Talk to us
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  );
}
