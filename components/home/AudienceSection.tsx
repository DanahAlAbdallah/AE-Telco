
const audiences = [
  {
    number: "01",
    title: "Mobile Operators",
    description:
      "Expand your global reach through direct connectivity and flexible telecommunications partnership models.",
    link: "/operators",
    linkText: "Explore partnerships",
  },
  {
    number: "02",
    title: "Wholesale Partners",
    description:
      "Connect through global traffic exchange, SMPP connectivity, and API integration.",
    link: "/wholesale-partners",
    linkText: "Discover wholesale",
  },
  {
    number: "03",
    title: "Businesses",
    description:
      "Reach your customers worldwide with messaging solutions built for business communication.",
    link: "/products",
    linkText: "Explore solutions",
  },
];

export default function AudienceSection() {
  return (
    <section className="relative overflow-hidden bg-brand-navy px-6 py-24 lg:px-10 lg:py-32">
      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-brand-plum/20 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* SECTION HEADING */}
        <div className="mb-16 max-w-2xl">
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-pink">
            <span className="h-px w-10 bg-brand-pink" />
            Who we work with
          </p>

          <h2 className="font-heading text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Connectivity for every{" "}
            <span className="text-brand-pink">connection.</span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-white/55">
            Whether you operate a network, exchange global traffic,
            or communicate with customers, we have solutions to support
            your connectivity needs.
          </p>
        </div>

        {/* AUDIENCE CARDS */}
        <div className="grid gap-8 md:grid-cols-3">
          {audiences.map((audience) => (
            <a
              key={audience.number}
              href={audience.link}
              className="group relative flex min-h-[340px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#151A49] to-[#080C2C] p-8 shadow-[0_16px_0_rgba(0,0,0,0.18),0_28px_45px_rgba(0,0,0,0.3)] transition-all duration-500 hover:-translate-y-3 hover:border-brand-pink/40 hover:shadow-[0_24px_0_rgba(0,0,0,0.15),0_40px_60px_rgba(0,0,0,0.4)]"
            >
              {/* CARD GLOW */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-brand-pink/10 blur-[65px] transition-all duration-500 group-hover:bg-brand-pink/25" />

              <div className="relative flex items-center justify-between">
                <span className="text-sm font-medium tracking-widest text-brand-pink">
                  / {audience.number}
                </span>

                <span className="text-2xl text-white/40 transition-all duration-300 group-hover:translate-x-2 group-hover:text-brand-pink">
                  ↗
                </span>
              </div>

              <div className="relative mt-auto pt-20">
                <h3 className="font-heading text-2xl font-semibold text-white">
                  {audience.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/55">
                  {audience.description}
                </p>

                <p className="mt-8 text-sm font-semibold text-brand-pink">
                  {audience.linkText} →
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
