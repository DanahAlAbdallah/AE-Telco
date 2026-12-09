const features = [
  {
    number: "01",
    title: "Global Reach",
    description:
      "Connecting businesses across 150+ countries through an extensive global telecommunications network.",
  },
  {
    number: "02",
    title: "Reliable Infrastructure",
    description:
      "Supporting business communication with dependable messaging connectivity and infrastructure.",
  },
  {
    number: "03",
    title: "Intelligent Connectivity",
    description:
      "Flexible messaging solutions designed to support the evolving communication needs of businesses.",
  },
];

export default function TrustSection() {
  return (
    <section className="bg-brand-light px-6 py-24 text-brand-navy lg:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        {/* SECTION INTRODUCTION */}
        <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-pink">
              <span className="h-px w-10 bg-brand-pink" />
              Why AE Telco
            </p>

            <h2 className="max-w-xl font-heading text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Connectivity that moves{" "}
              <span className="text-brand-pink">business</span> forward.
            </h2>
          </div>

          <p className="max-w-lg text-base leading-8 text-brand-navy/60 lg:justify-self-end">
            We bring businesses and telecommunications networks together through
            global reach, dependable infrastructure, and flexible messaging
            solutions.
          </p>
        </div>

        {/* FEATURE LIST */}
        <div className="mt-20 grid border-t border-brand-navy/15 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.number}
              className="group border-b border-brand-navy/15 py-10 transition-colors hover:bg-white/60 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-brand-pink">
                  / {feature.number}
                </span>

                <span className="text-2xl text-brand-pink transition-transform group-hover:translate-x-2">
                  →
                </span>
              </div>

              <h3 className="mt-12 font-heading text-xl font-semibold">
                {feature.title}
              </h3>

              <p className="mt-4 max-w-xs text-sm leading-7 text-brand-navy/60">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
