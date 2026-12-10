const routes = [
  "M 190 145 Q 320 30 430 155",
  "M 430 155 Q 560 70 680 170",
  "M 430 155 Q 450 250 540 300",
  "M 190 145 Q 310 260 350 320",
  "M 540 300 Q 680 260 760 190",
  "M 350 320 Q 440 390 540 300",
];

const locations = [
  { x: 190, y: 145 },
  { x: 350, y: 320 },
  { x: 430, y: 155 },
  { x: 540, y: 300 },
  { x: 680, y: 170 },
  { x: 760, y: 190 },
];

export default function NetworkSection() {
  return (
    <section className="relative overflow-hidden bg-brand-navy px-6 py-24 text-white lg:px-10 lg:py-32">
      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-brand-plum/20 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* SECTION HEADING */}
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-pink">
              <span className="h-px w-10 bg-brand-pink" />
              Global connectivity
            </p>

            <h2 className="font-heading text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              One network.
              <br />
              <span className="text-brand-pink">Countless connections.</span>
            </h2>
          </div>

          <p className="max-w-lg text-base leading-8 text-white/55 lg:justify-self-end">
            Bringing businesses and telecommunications networks together through
            global messaging connectivity across more than 150 countries.
          </p>
        </div>

        {/* NETWORK MAP */}
        <div className="relative mt-16 overflow-hidden rounded-3xl border border-white/10 bg-[#080C2B] p-4 shadow-[0_30px_80px_rgba(0,0,0,0.3)] sm:p-8">
          {/* MAP GLOW */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-plum/10 blur-[100px]" />

          <div className="relative">
            <div className="absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full border border-white/10 bg-brand-navy/80 px-4 py-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-brand-pink" />
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/65">
                Global network
              </span>
            </div>

            <svg
              viewBox="0 0 900 460"
              className="h-auto w-full"
              fill="none"
              role="img"
              aria-label="Illustrative global telecommunications network map"
            >
              <defs>
                <pattern
                  id="map-dots"
                  width="12"
                  height="12"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="2" cy="2" r="1" fill="#A9B0D0" opacity="0.22" />
                </pattern>

                <filter id="pink-glow">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* SUBTLE MAP GRID */}
              {Array.from({ length: 9 }, (_, i) => (
                <line
                  key={`vertical-${i}`}
                  x1={100 + i * 90}
                  y1="30"
                  x2={100 + i * 90}
                  y2="430"
                  stroke="white"
                  opacity="0.04"
                />
              ))}

              {Array.from({ length: 5 }, (_, i) => (
                <line
                  key={`horizontal-${i}`}
                  x1="50"
                  y1={70 + i * 80}
                  x2="850"
                  y2={70 + i * 80}
                  stroke="white"
                  opacity="0.04"
                />
              ))}

              {/* ABSTRACT CONTINENT SHAPES */}
              <g fill="url(#map-dots)" stroke="#929ABF" strokeOpacity="0.18">
                {/* NORTH AMERICA */}
                <path d="M80 95 L135 65 L205 78 L250 110 L230 145 L195 160 L180 205 L145 225 L115 190 L90 150 Z" />

                {/* SOUTH AMERICA */}
                <path d="M235 230 L280 245 L300 290 L285 340 L265 390 L245 355 L230 300 Z" />

                {/* EUROPE */}
                <path d="M385 105 L435 90 L470 115 L455 145 L420 155 L390 140 Z" />

                {/* AFRICA */}
                <path d="M400 175 L465 165 L495 205 L475 270 L445 330 L415 285 L390 220 Z" />

                {/* ASIA */}
                <path d="M480 95 L550 65 L650 75 L730 110 L790 145 L750 190 L680 180 L620 205 L560 165 L500 150 Z" />

                {/* AUSTRALIA */}
                <path d="M690 285 L745 270 L785 300 L760 335 L710 330 Z" />
              </g>

              {/* CONNECTION ROUTES */}
              <g
                stroke="#E73476"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.85"
                filter="url(#pink-glow)"
              >
                {routes.map((route, index) => (
                  <path
                    key={index}
                    d={route}
                    strokeDasharray="7 9"
                    className="network-route"
                  />
                ))}
              </g>

              {/* CONNECTION POINTS */}
              {locations.map((location, index) => (
                <g key={index}>
                  <circle
                    cx={location.x}
                    cy={location.y}
                    r="13"
                    fill="#E73476"
                    opacity="0.12"
                  />
                  <circle
                    cx={location.x}
                    cy={location.y}
                    r="5"
                    fill="#E73476"
                    filter="url(#pink-glow)"
                  />
                  <circle cx={location.x} cy={location.y} r="2" fill="white" />
                </g>
              ))}
            </svg>
          </div>

          {/* MAP FOOTER */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-2 pt-5">
            <p className="text-xs text-white/40">
              Illustrative global connectivity visualization
            </p>

            <div className="flex items-center gap-3 text-xs text-white/50">
              <span className="h-2 w-2 rounded-full bg-brand-pink" />
              Network connection points
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
