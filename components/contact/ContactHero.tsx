
import { ArrowDown } from "lucide-react";

export default function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-brand-navy px-6 pb-12 pt-32 text-white lg:px-10 lg:pb-16 lg:pt-36">
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[350px] w-[350px] rounded-full bg-brand-pink/10 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-brand-pink">
          Get in touch
        </p>

        <h1 className="max-w-3xl font-heading text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
          Let's make meaningful
          <span className="block text-brand-pink">
            connections.
          </span>
        </h1>

        <div className="mt-6 flex flex-col justify-between gap-5 border-t border-white/15 pt-5 sm:flex-row sm:items-center">
          <p className="max-w-xl text-sm leading-7 text-white/60 md:text-base">
            Have a project in mind or looking for a connectivity partner?
            We'd love to hear from you.
          </p>

          <a
            href="#contact"
            className="group inline-flex w-fit items-center gap-3 text-sm font-semibold text-white transition hover:text-brand-pink"
          >
            Start a conversation

            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition group-hover:border-brand-pink group-hover:bg-brand-pink">
              <ArrowDown size={16} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
