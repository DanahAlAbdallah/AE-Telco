const features = [
  {
    number: "01",
    title: "Global Reach",
    description:
      "Connecting businesses across 150+ countries through an extensive global telecommunications network.",
    visual: "globe",
  },
  {
    number: "02",
    title: "Reliable Infrastructure",
    description:
      "Supporting business communication with dependable messaging connectivity and infrastructure.",
    visual: "signal",
  },
  {
    number: "03",
    title: "Intelligent Connectivity",
    description:
      "Flexible messaging solutions designed around the evolving communication needs of businesses.",
    visual: "network",
  },
];

function FeatureVisual({ type }: { type: string }) {
  return (
    <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#101644] to-[#29204F]">
      <div className="absolute -right-8 -top-12 h-36 w-36 rounded-full bg-brand-pink/20 blur-2xl" />

      {type === "globe" && (
        <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-brand-pink/50">
          <div className="absolute h-full w-10 rounded-full border border-brand-pink/40" />
          <div className="absolute h-10 w-full rounded-full border border-brand-pink/40" />
          <div className="h-3 w-3 rounded-full bg-brand-pink shadow-[0_0_18px_#E73476]" />
          <span className="absolute -right-3 top-5 h-2 w-2 rounded-full bg-white shadow-[0_0_12px_white]" />
          <span className="absolute -bottom-1 left-4 h-2 w-2 rounded-full bg-brand-pink" />
        </div>
      )}

      {type === "signal" && (
        <div className="relative flex items-center gap-2">
          {[5, 9, 14, 20, 27].map((height, index) => (
            <div
              key={index}
              style={{ height: `${height * 3}px` }}
              className="w-2 rounded-full bg-brand-pink shadow-[0_0_12px_rgba(231,52,118,0.4)]"
            />
          ))}
        </div>
      )}

      {type === "network" && (
        <div className="relative h-24 w-40">
          <div className="absolute left-1/2 top-1/2 h-px w-28 -translate-x-1/2 -translate-y-1/2 rotate-[-25deg] bg-brand-pink/70" />
          <div className="absolute left-1/2 top-1/2 h-px w-28 -translate-x-1/2 -translate-y-1/2 rotate-[25deg] bg-brand-pink/70" />
          <div className="absolute left-1/2 top-1/2 h-24 w-px -translate-x-1/2 -translate-y-1/2 bg-brand-pink/70" />

          {[
            "left-1 top-2",
            "right-1 top-2",
            "left-1 bottom-2",
            "right-1 bottom-2",
            "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
          ].map((position, index) => (
            <span
              key={index}
              className={`absolute ${position} h-3 w-3 rounded-full border-2 border-brand-pink bg-[#15163F] shadow-[0_0_12px_#E73476]`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function TrustSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-brand-light px-6 py-24 text-brand-navy lg:px-10 lg:py-32"
    >
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-brand-pink/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* SECTION INTRODUCTION */}
        <div className="mb-16 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-pink">
              <span className="h-px w-10 bg-brand-pink" />
              The AE Telco advantage
            </p>

            <h2 className="max-w-2xl font-heading text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              More than connectivity.
              <br />
              <span className="text-brand-pink">A world of possibilities.</span>
            </h2>
          </div>

          <div className="lg:justify-self-end">
            <p className="max-w-md text-base leading-8 text-brand-navy/60">
              We bring businesses and telecommunications networks together
              through global reach, dependable infrastructure, and flexible
              messaging solutions.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span className="h-px w-8 bg-brand-pink" />
              <span className="text-sm font-semibold text-brand-navy">
                Connecting businesses worldwide
              </span>
            </div>
          </div>
        </div>

        {/* FEATURE CARDS */}
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.number}
              className="group rounded-2xl border border-brand-navy/5 bg-white p-5 shadow-[0_12px_30px_rgba(0,4,50,0.06)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_45px_rgba(0,4,50,0.13)] sm:p-6"
            >
              <FeatureVisual type={feature.visual} />

              <div className="mt-7 flex items-center justify-between">
                <span className="text-xs font-semibold tracking-[0.2em] text-brand-pink">
                  / {feature.number}
                </span>

                <span className="text-xl text-brand-pink transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </div>

              <h3 className="mt-4 font-heading text-xl font-semibold">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-brand-navy/60">
                {feature.description}
              </p>

              <div className="mt-7 h-1 w-10 rounded-full bg-brand-pink transition-all duration-500 group-hover:w-20" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
