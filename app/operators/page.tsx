import type { Metadata } from "next";
import { ArrowRight, Network, MessageCircle, Handshake } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// FOR SEO
export const metadata: Metadata = {
  title: "Telecom Operator Partnerships",
  description:
    "Explore AE Telco's direct connectivity and partnership opportunities for telecom operators, including firewall integration, traffic management, and revenue recovery.",
  alternates: {
    canonical: "/operators",
  },
};
const discussionTopics = [
  {
    number: "01",
    icon: Network,
    title: "Network requirements",
    description:
      "Discuss your connectivity needs, priorities, and technical requirements.",
  },
  {
    number: "02",
    icon: Handshake,
    title: "Potential collaboration",
    description:
      "Explore opportunities to work together and develop a suitable partnership.",
  },
  {
    number: "03",
    icon: MessageCircle,
    title: "Business discussions",
    description:
      "Tell us about your goals and the challenges you would like to address.",
  },
];

export default function OperatorsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-brand-navy text-white">
      <Navbar />

      {/* HERO */}
      <section className="relative px-6 pb-24 pt-40 lg:px-10 lg:pb-32 lg:pt-48">
        <div className="pointer-events-none absolute -right-40 top-10 h-[400px] w-[400px] rounded-full bg-brand-pink/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.3em] text-brand-pink">
            For mobile operators
          </p>

          <h1 className="max-w-5xl font-heading text-5xl font-semibold leading-tight sm:text-6xl lg:text-7xl">
            Connecting the people
            <span className="block text-brand-pink">
              behind global networks.
            </span>
          </h1>

          <div className="mt-10 flex flex-col justify-between gap-8 border-t border-white/15 pt-8 sm:flex-row sm:items-end">
            <p className="max-w-xl text-base leading-8 text-white/60 md:text-lg">
              Every operator has different needs. Let's start a conversation
              about your requirements and explore how we could work together.
            </p>

            <a
              href="/contact"
              className="group inline-flex w-fit items-center gap-3 rounded-full bg-brand-pink px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-plum"
            >
              Get in touch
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
              Working together
            </p>

            <h2 className="max-w-xl font-heading text-4xl font-semibold leading-tight md:text-5xl">
              Every connection starts with
              <span className="text-brand-pink"> understanding.</span>
            </h2>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-base leading-8 text-brand-navy/65 md:text-lg">
              Understanding your network, business priorities, and requirements
              is the first step towards exploring a meaningful collaboration.
            </p>

            <p className="mt-5 text-base leading-8 text-brand-navy/65 md:text-lg">
              We'd welcome the opportunity to learn more about your organization
              and discuss your needs.
            </p>
          </div>
        </div>
      </section>

      {/* DISCUSSION TOPICS */}
      <section className="bg-brand-navy px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-brand-pink">
              Start a conversation
            </p>

            <h2 className="font-heading text-4xl font-semibold leading-tight md:text-5xl">
              What would you like to
              <span className="text-brand-pink"> explore?</span>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {discussionTopics.map((topic) => {
              const Icon = topic.icon;

              return (
                <div
                  key={topic.number}
                  className="group rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-pink/50 hover:bg-white/[0.07] lg:p-9"
                >
                  <div className="mb-12 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-pink/10 text-brand-pink">
                      <Icon size={23} />
                    </div>

                    <span className="text-sm font-medium text-white/30">
                      {topic.number}
                    </span>
                  </div>

                  <h3 className="mb-4 text-xl font-semibold">{topic.title}</h3>

                  <p className="text-sm leading-7 text-white/50">
                    {topic.description}
                  </p>
                </div>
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
              Let's connect
            </p>

            <h2 className="max-w-2xl font-heading text-4xl font-semibold leading-tight md:text-5xl">
              Have something in mind?
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-white/80">
              Get in touch with our team and tell us what you're looking for.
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
