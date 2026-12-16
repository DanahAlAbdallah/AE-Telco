
"use client";

import { motion } from "framer-motion";
import GlobeLoader from "@/components/globe/GlobeLoader";

export default function HeroSection() {
  return (
    <section className="relative isolate min-h-[calc(100vh-90px)] overflow-hidden bg-[linear-gradient(115deg,#000432_0%,#0B4D8B_55%,#8D2370_100%)]">

      {/* DARK OVERLAY */}
      <div className="pointer-events-none absolute inset-0 bg-[#000432]/35" />

      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -right-40 top-10 h-[550px] w-[550px] rounded-full bg-brand-plum/30 blur-[120px]" />

      {/* HERO CONTENT */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-90px)] max-w-7xl items-center px-6 py-20 lg:px-10">

        <motion.div
          className="relative z-10 max-w-3xl"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="mb-7 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.25em] text-brand-pink">
            <span className="h-px w-10 bg-brand-pink" />
            Connecting the world
          </p>

          <h1 className="font-heading text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
            Global reach.
            <br />
            <span className="text-brand-pink">Seamless</span> connections.
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-white/80 sm:text-lg">
            Powering global communication through reliable messaging, intelligent
            connectivity, and telecommunications solutions built for businesses
            worldwide.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#products"
              className="rounded-full bg-brand-pink px-7 py-4 text-sm font-semibold text-white transition hover:bg-brand-plum"
            >
              Explore our solutions →
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/30 px-7 py-4 text-sm font-semibold text-white transition hover:border-brand-pink hover:text-brand-pink"
            >
              Talk to our team
            </a>
          </div>
        </motion.div>

        {/* GLOBE */}
        <motion.div
          className="relative z-10 hidden md:block md:h-[300px] md:w-[300px] lg:h-[450px] lg:w-[450px]"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          <GlobeLoader />
        </motion.div>

      </div>
    </section>
  );
}
