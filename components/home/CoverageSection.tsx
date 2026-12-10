import CoverageMap from "./CoverageMap";

const coverageTypes = [
  {
    title: "Direct Connections",
    description: "Coverage through direct operator connections.",
    color: "bg-brand-pink",
  },
  {
    title: "Tier-1 Partner Coverage",
    description: "Extended reach through trusted network partners.",
    color: "bg-brand-plum",
  },
];

export default function CoverageSection() {
  return (
    <section
      id="coverage"
      className="bg-white px-6 py-24 text-brand-navy lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        {/* SECTION INTRODUCTION */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-brand-pink">
              Global coverage
            </p>

            <h2 className="font-heading text-4xl font-semibold leading-tight md:text-5xl">
              One network.
              <span className="text-brand-plum"> Global reach.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-gray-500 md:text-base">
            Explore our global connectivity footprint, combining direct operator
            connections with extended reach through Tier-1 partners.
          </p>
        </div>

        {/* MAP CONTAINER */}
        <div className="relative overflow-hidden rounded-3xl bg-brand-navy p-6 shadow-2xl shadow-brand-navy/15 md:p-10">
          {/* COVERAGE SUMMARY */}
          <div className="mb-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
              <p className="text-xs uppercase tracking-widest text-white/40">
                Global reach
              </p>
              <p className="mt-2 font-heading text-3xl font-semibold text-white">
                150+
              </p>
              <p className="mt-1 text-sm text-white/50">Countries covered</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
              <p className="text-xs uppercase tracking-widest text-white/40">
                Network model
              </p>
              <p className="mt-2 font-heading text-xl font-semibold text-white">
                Direct
              </p>
              <p className="mt-1 text-sm text-white/50">Operator connections</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
              <p className="text-xs uppercase tracking-widest text-white/40">
                Extended reach
              </p>
              <p className="mt-2 font-heading text-xl font-semibold text-white">
                Tier-1
              </p>
              <p className="mt-1 text-sm text-white/50">Partner coverage</p>
            </div>
          </div>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-5">
            <div>
              <p className="text-sm font-medium text-white/50">
                NETWORK FOOTPRINT
              </p>
              <p className="mt-1 text-xl font-semibold text-white">
                Connecting businesses worldwide
              </p>
            </div>

            {/* MAP LEGEND */}
            <div className="flex flex-wrap gap-5">
              {coverageTypes.map((type) => (
                <div key={type.title} className="flex items-center gap-2">
                  <span className={`h-3 w-3 rounded-full ${type.color}`} />
                  <span className="text-xs text-white/75">{type.title}</span>
                </div>
              ))}
            </div>
          </div>

          {/* MAP PLACEHOLDER */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-2 md:p-5">
            <CoverageMap />
          </div>

          <p className="mt-5 text-xs text-white/40">
            Illustrative preview — sample data, not verified network coverage.
          </p>
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href="/coverage"
            className="inline-flex items-center gap-3 rounded-full bg-brand-pink px-7 py-4 text-sm font-semibold text-white transition hover:bg-brand-plum"
          >
            Explore global coverage
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
