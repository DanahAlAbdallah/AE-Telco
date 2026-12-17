"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

const audiences = [
  {
    title: "Mobile Operators",
    description:
      "Expand your global reach through direct connectivity and flexible telecommunications partnership models.",
    link: "/operators",
    linkText: "Explore partnerships",
    place: "md:left-[17%] md:top-[32%]",
    route: "M500 198 C400 198 300 192 170 192",
  },
  {
    title: "Wholesale Partners",
    description:
      "Connect through global traffic exchange, SMPP connectivity, and API integration.",
    link: "/wholesale",
    linkText: "Discover wholesale",
    place: "md:left-[83%] md:top-[32%]",
    route: "M500 198 C600 198 700 192 830 192",
  },
  {
    title: "Businesses",
    description:
      "Reach your customers worldwide with messaging solutions built for business communication.",
    link: "/products",
    linkText: "Explore solutions",
    place: "md:left-1/2 md:top-[83%]",
    route: "M500 198 C500 300 500 400 500 490",
  },
];

// Scroll position (0–1) where each audience is fully in focus
const STOPS = [0.18, 0.5, 0.82];
const HOLD = 0.07; // how long a card stays fully focused
const FADE = 0.16; // how gradually focus hands over

const DESKTOP = "(min-width: 768px)";

function useIsDesktop() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(DESKTOP);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia(DESKTOP).matches,
    () => true,
  );
}

// 0 = resting, 1 = in focus, with eased edges
function focusAt(progress: number, index: number) {
  const p = Math.min(Math.max(progress, STOPS[0]), STOPS[2]);
  const distance = Math.abs(p - STOPS[index]);
  const t = Math.min(Math.max(1 - (distance - HOLD) / FADE, 0), 1);
  return t * t * (3 - 2 * t);
}

type ItemProps = {
  index: number;
  progress: MotionValue<number>;
};

function Route({ index, progress }: ItemProps) {
  const focus = useTransform(progress, (p) => focusAt(p, index));
  const { route } = audiences[index];

  return (
    <>
      <path
        d={route}
        stroke="#E73476"
        strokeOpacity="0.2"
        strokeWidth="1.5"
        strokeDasharray="4 9"
      />
      <motion.path
        d={route}
        stroke="#E73476"
        strokeWidth="2"
        style={{ pathLength: focus, opacity: focus }}
      />
    </>
  );
}

function AudienceCard({
  index,
  progress,
  isDesktop,
  isActive,
  onFocus,
}: ItemProps & {
  isDesktop: boolean;
  isActive: boolean;
  onFocus: () => void;
}) {
  const audience = audiences[index];
  const focus = useTransform(progress, (p) => focusAt(p, index));

  // Desktop: all cards visible. Mobile: one card at a time.
  const opacity = useTransform(focus, (f) =>
    isDesktop ? 0.45 + f * 0.55 : Math.max((f - 0.45) / 0.55, 0),
  );
  const scale = useTransform(focus, [0, 1], [0.93, 1.07]);
  const y = useTransform(focus, [0, 1], [isDesktop ? 0 : 24, 0]);
  const borderColor = useTransform(
    focus,
    [0, 1],
    ["rgba(231,52,118,0.15)", "rgba(231,52,118,0.85)"],
  );

  return (
    <div
      className={`absolute left-1/2 top-[72%] z-20 w-[min(88vw,320px)] -translate-x-1/2 -translate-y-1/2 md:w-[min(30vw,300px)] ${audience.place} ${
        isDesktop || isActive ? "" : "pointer-events-none"
      }`}
    >
      <motion.a
        href={audience.link}
        onFocus={(e) => {
          // Only keyboard focus should move the page
          if (e.currentTarget.matches(":focus-visible")) onFocus();
        }}
        style={{ opacity, scale, y, borderColor }}
        className="group flex min-h-[210px] flex-col justify-between rounded-3xl border bg-[#10143D]/95 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.3)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-pink"
      >
        <div>
          <h3 className="font-heading text-[22px] font-semibold tracking-tight text-white">
            {audience.title}
          </h3>
          <p className="mt-3 text-[13px] leading-relaxed text-white/65">
            {audience.description}
          </p>
        </div>

        <span className="mt-5 flex items-center gap-2 text-sm font-semibold text-brand-pink">
          {audience.linkText}
          <span className="transition-transform duration-300 group-hover:translate-x-1.5">
            →
          </span>
        </span>
      </motion.a>
    </div>
  );
}

export default function AudienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const isDesktop = useIsDesktop();
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Critically damped feel: follows the scroll closely, no bounce
  const spring = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
    restDelta: 0.0005,
  });
  const progress = reduceMotion ? scrollYProgress : spring;

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(p < 0.34 ? 0 : p < 0.66 ? 1 : 2);
  });

  const goTo = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;

    const top = section.getBoundingClientRect().top + window.scrollY;
    const distance = section.offsetHeight - window.innerHeight;

    window.scrollTo({
      top: top + distance * STOPS[index],
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <section ref={sectionRef} className="relative h-[280vh] bg-brand-navy">
      <div className="sticky top-0 flex h-svh min-h-[600px] items-center justify-center overflow-hidden px-4">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-plum/15 blur-[150px]" />

        <div className="relative h-[min(80svh,650px)] w-full max-w-6xl">
          <svg
            viewBox="0 0 1000 600"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
          >
            {audiences.map((audience, i) => (
              <Route key={audience.link} index={i} progress={progress} />
            ))}
          </svg>

          {/* Central hub */}
          <div className="absolute left-1/2 top-[18%] z-10 flex h-40 w-40 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-brand-pink/40 bg-[#0C1035] text-center shadow-[0_0_90px_rgba(231,52,118,0.16)] md:top-[33%] md:h-52 md:w-52">
            <span className="text-sm font-semibold text-brand-pink">
              AE Telco
            </span>
            <h2 className="mt-2 max-w-[165px] font-heading text-2xl font-semibold leading-tight md:text-[27px] tracking-tight text-white">
              Who We Work With
            </h2>
          </div>

          {audiences.map((audience, i) => (
            <AudienceCard
              key={audience.link}
              index={i}
              progress={progress}
              isDesktop={isDesktop}
              isActive={active === i}
              onFocus={() => goTo(i)}
            />
          ))}
        </div>

        {/* Step controls */}
        <nav
          aria-label="Audiences"
          className="absolute bottom-4 left-0 right-0 z-30 flex justify-center gap-2"
        >
          {audiences.map((audience, i) => (
            <button
              key={audience.link}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show ${audience.title}`}
              aria-current={active === i ? "step" : undefined}
              className="flex h-8 items-center px-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-pink"
            >
              <span
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  active === i ? "w-10 bg-brand-pink" : "w-4 bg-white/25"
                }`}
              />
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}