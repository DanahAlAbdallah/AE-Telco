"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Globe2,
  MoveDown,
  Radio,
  UserRound,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const exhibitions = [
  {
    number: "01",
    eyebrow: "Our vision",
    title: "A world connected without limits.",
    description:
      "We envision a world where distance never stands in the way of communication. Where businesses can reach people, opportunities cross borders, and every connection has the power to move something forward.",
    image: null,
    imageAlt: "",
    label: "OUR VISION",
    note: "",
  },
  {
    number: "02",
    eyebrow: "Our mission",
    title: "Making every connection count.",
    description:
      "Our mission is to make global communication simpler, more reliable and more accessible. Through messaging solutions, trusted network relationships and technology, we help businesses connect with their audiences around the world.",
    image: null,
    imageAlt: "",
    label: "OUR MISSION",
    note: "",
  },
  {
    number: "03",
    eyebrow: "Our journey",
    title: "Built on ambition. Growing through connection.",
    description:
      "Our journey is shaped by the relationships we build, the challenges we solve and the connections we make possible. From our beginnings to the network we continue to develop, every chapter has helped shape who we are today.",
    image: null,
    imageAlt: "",
    label: "OUR JOURNEY",
    note: "Company milestones and dates to be added after confirmation.",
  },
  {
    number: "04",
    eyebrow: "Our people",
    title: "Behind every connection, there are people.",
    description:
      "Meet the people whose knowledge, ideas and dedication bring our vision to life.",
    image: null,
    imageAlt: "",
    label: "OUR TEAM",
    note: "",
  },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-brand-pink sm:text-xs">
      <span className="h-px w-8 bg-brand-pink" />
      {children}
    </p>
  );
}

function NetworkArtwork() {
  return (
    <div className="relative flex aspect-square w-full max-w-[460px] items-center justify-center overflow-hidden rounded-full border border-white/10 bg-[#080D2B]">
      <div className="absolute h-[85%] w-[85%] rounded-full border border-brand-pink/10" />
      <div className="absolute h-[65%] w-[65%] rounded-full border border-brand-pink/20" />
      <div className="absolute h-[42%] w-[42%] rounded-full border border-brand-pink/30" />

      <div className="absolute h-full w-px rotate-45 bg-brand-pink/20" />
      <div className="absolute h-full w-px -rotate-45 bg-brand-pink/20" />
      <div className="absolute h-px w-full bg-brand-pink/20" />
      <div className="absolute h-px w-full rotate-90 bg-brand-pink/20" />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute h-[75%] w-[75%] rounded-full border border-dashed border-brand-pink/40"
      />

      {[
        "top-[16%] left-[48%]",
        "top-[35%] right-[12%]",
        "bottom-[22%] right-[25%]",
        "bottom-[15%] left-[30%]",
        "top-[40%] left-[10%]",
      ].map((position, index) => (
        <motion.span
          key={position}
          animate={{
            opacity: [0.35, 1, 0.35],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 2.5,
            delay: index * 0.4,
            repeat: Infinity,
          }}
          className={`absolute ${position} h-3 w-3 rounded-full bg-brand-pink shadow-[0_0_25px_#E73476]`}
        />
      ))}

      <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border border-brand-pink/40 bg-brand-plum/30 shadow-[0_0_70px_rgba(231,52,118,0.2)] backdrop-blur-xl sm:h-32 sm:w-32">
        <Globe2 size={48} strokeWidth={1} className="text-brand-pink" />
      </div>
    </div>
  );
}

function Entrance() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-navy px-5 text-center">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-brand-plum/30 blur-[150px]" />
        <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-brand-pink/10 blur-[150px]" />

        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 mx-auto max-w-6xl pt-24"
      >
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          animate={{ opacity: 1, letterSpacing: "0.4em" }}
          transition={{ duration: 1.2 }}
          className="mb-10 text-[10px] font-semibold uppercase text-brand-pink sm:text-xs"
        >
          An AE Telco experience
        </motion.p>

        <h1 className="font-heading text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl md:text-8xl lg:text-[110px]">
          BEYOND
          <span className="block text-brand-pink">BORDERS.</span>
          <span className="mt-2 block text-white/80">BUILT ON</span>
          <span className="block">CONNECTIONS.</span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mx-auto mt-9 max-w-lg text-sm leading-7 text-white/50 sm:text-base"
        >
          Step inside the story of AE Telco. Explore the ideas, people and
          connections behind our journey.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-16 flex flex-col items-center gap-4"
        >
          <span className="text-[9px] uppercase tracking-[0.35em] text-white/40">
            Begin the experience
          </span>

          <motion.div
            animate={{ y: [0, 9, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-pink/40 text-brand-pink"
          >
            <ArrowDown size={18} />
          </motion.div>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-8 left-8 hidden text-[9px] uppercase tracking-[0.3em] text-white/25 md:block">
        AE TELCO — THE STORY
      </div>

      <div className="absolute bottom-8 right-8 hidden text-[9px] uppercase tracking-[0.3em] text-white/25 md:block">
        01 / 05
      </div>
    </section>
  );
}

function ExhibitionVisual({ index }: { index: number }) {
  const item = exhibitions[index];

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="absolute -inset-5 rounded-full bg-brand-pink/10 blur-[80px]" />

      <div className="relative aspect-[4/5] max-h-[65vh] overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-brand-plum/50 via-[#080D2B] to-brand-pink/10">
        {item.image ? (
          <Image
            src={item.image}
            alt={item.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center p-8">
            {index === 1 ? (
              <NetworkArtwork />
            ) : (
              <div className="text-center">
                <Globe2
                  size={75}
                  strokeWidth={0.8}
                  className="mx-auto text-brand-pink"
                />
                <p className="mt-8 text-xs uppercase tracking-[0.3em] text-white/40">
                  The future of connectivity
                </p>
              </div>
            )}
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-transparent to-transparent" />

        <p className="absolute bottom-7 left-7 text-[10px] uppercase tracking-[0.35em] text-brand-pink">
          {item.label}
        </p>
      </div>
    </div>
  );
}

function ExhibitionText({ index }: { index: number }) {
  const item = exhibitions[index];

  return (
    <div className="relative z-10">
      <p className="mb-8 text-[10px] font-semibold uppercase tracking-[0.4em] text-brand-pink">
        Exhibition {item.number} — {item.eyebrow}
      </p>

      <span className="font-heading text-7xl font-semibold text-white/[0.06] sm:text-9xl">
        {item.number}
      </span>

      <h2 className="mt-2 max-w-xl font-heading text-4xl font-semibold leading-tight sm:text-6xl lg:text-7xl">
        {item.title}
      </h2>

      <p className="mt-8 max-w-lg text-sm leading-8 text-white/50 sm:text-base">
        {item.description}
      </p>

      {item.note && <p className="mt-5 text-xs text-white/30">{item.note}</p>}

      <div className="mt-12 flex items-center gap-4">
        <span className="text-xs text-brand-pink">{item.number} / 04</span>

        <span className="h-px w-16 bg-brand-pink/50" />

        <span className="text-[9px] uppercase tracking-[0.3em] text-white/30">
          Scroll to explore
        </span>
      </div>
    </div>
  );
}

const teamMembers = [
  {
    number: "01",
    name: "Team Member One",
    role: "Leadership",
    description: "Guiding the company's vision and direction.",
    initials: "01",
  },
  {
    number: "02",
    name: "Team Member Two",
    role: "Operations",
    description: "Keeping global operations connected.",
    initials: "02",
  },
  {
    number: "03",
    name: "Team Member Three",
    role: "Technology",
    description: "Building the systems behind connectivity.",
    initials: "03",
  },
  {
    number: "04",
    name: "Team Member Four",
    role: "Commercial",
    description: "Building partnerships and opportunities.",
    initials: "04",
  },
  {
    number: "05",
    name: "Team Member Five",
    role: "Team",
    description: "Making every connection count.",
    initials: "05",
  },
];

function PeopleGallery() {
  return (
    <div className="w-full">
      <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.4em] text-brand-pink">
            The people behind the connections
          </p>

          <h2 className="max-w-2xl font-heading text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Great connections.
            <span className="block text-white/40">Extraordinary people.</span>
          </h2>
        </div>

        <p className="max-w-xs text-sm leading-7 text-white/40">
          Meet the people whose ideas, expertise and dedication help move AE
          Telco forward.
        </p>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.13,
            },
          },
        }}
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5"
      >
        {teamMembers.map((person, index) => (
          <motion.article
            key={person.number}
            variants={{
              hidden: {
                opacity: 0,
                y: 45,
                scale: 0.94,
              },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
              },
            }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`group relative min-w-0 ${
              index === 4
                ? "col-span-2 mx-auto w-1/2 sm:col-span-1 sm:w-full"
                : ""
            }`}
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-brand-plum/70 via-[#15152F] to-[#080D2B] transition-all duration-500 group-hover:-translate-y-3 group-hover:border-brand-pink/60 group-hover:shadow-[0_15px_50px_rgba(231,52,118,0.18)] sm:rounded-3xl">
              {/* TEMPORARY PORTRAIT PLACEHOLDER */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(231,52,118,0.25),transparent_60%)]" />

                <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-brand-pink/40 bg-brand-pink/10 text-brand-pink transition-transform duration-700 group-hover:scale-110 sm:h-24 sm:w-24">
                  <UserRound
                    size={42}
                    strokeWidth={1}
                    className="sm:h-12 sm:w-12"
                  />
                </div>

                <span className="absolute bottom-4 right-4 font-heading text-5xl font-semibold text-white/[0.07] sm:text-7xl">
                  {person.initials}
                </span>
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-[#080D2B] via-transparent to-transparent opacity-90" />

              <div className="absolute bottom-4 left-3 right-3 sm:bottom-6 sm:left-5 sm:right-5">
                <span className="mb-2 block text-[8px] uppercase tracking-[0.2em] text-brand-pink sm:text-[9px]">
                  {person.role}
                </span>

                <h3 className="font-heading text-xs font-semibold leading-tight text-white sm:text-base lg:text-lg">
                  {person.name}
                </h3>

                <p className="mt-2 hidden text-xs leading-5 text-white/50 sm:block">
                  {person.description}
                </p>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <span className="h-px w-5 bg-brand-pink/70" />
              <span className="text-[8px] uppercase tracking-[0.2em] text-white/30">
                0{index + 1}
              </span>
            </div>
          </motion.article>
        ))}
      </motion.div>

      <div className="mt-8 flex items-center gap-3">
        <div className="h-px w-12 bg-brand-pink" />
        <p className="text-[9px] uppercase tracking-[0.3em] text-white/30">
          Five people. One shared vision.
        </p>
      </div>
    </div>
  );
}

function HorizontalMuseum() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, (progress) => {
    const track = trackRef.current;

    if (!track) return 0;

    const distance = track.scrollWidth - window.innerWidth;

    return -progress * distance;
  });

  return (
    <>
      {/* DESKTOP HORIZONTAL MUSEUM */}
      <section
        ref={sectionRef}
        className="relative hidden h-[400vh] bg-[#080D2B] md:block"
      >
        <div className="sticky top-20 h-[calc(100vh-5rem)] w-full overflow-hidden">
          {/* <div className="absolute left-6 top-28 z-20 sm:left-10 lg:left-16">
            <SectionLabel>Inside the AE Telco museum</SectionLabel>
          </div> */}

          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex h-full w-max items-center"
          >
            {exhibitions.map((item, index) => (
              <article
                key={item.number}
                className="relative flex h-full w-screen shrink-0 items-center px-6 sm:px-12 lg:px-20"
              >
                {index === 3 ? (
                  <div className="mx-auto w-full max-w-[1500px]">
                    <PeopleGallery />
                  </div>
                ) : (
                  <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-20">
                    {index === 3 ? (
                      <PeopleGallery />
                    ) : (
                      <>
                        <ExhibitionText index={index} />
                        <ExhibitionVisual index={index} />
                      </>
                    )}
                  </div>
                )}

                <span className="pointer-events-none absolute bottom-10 right-10 text-[9px] uppercase tracking-[0.3em] text-white/20">
                  AE TELCO / EXHIBITION {item.number}
                </span>
              </article>
            ))}
          </motion.div>

          {/* PROGRESS */}
          <div className="absolute bottom-5 left-6 right-6 z-20 flex items-center gap-4 sm:left-10 sm:right-10 lg:left-16 lg:right-16">
            <span className="text-[9px] text-white/40">01</span>

            <div className="h-[2px] flex-1 overflow-hidden bg-white/10">
              <motion.div
                style={{
                  scaleX: scrollYProgress,
                  transformOrigin: "left",
                }}
                className="h-full bg-brand-pink"
              />
            </div>

            <span className="text-[9px] text-white/40">04</span>
          </div>
        </div>
      </section>

      {/* MOBILE VERTICAL MUSEUM */}
      <section className="bg-[#080D2B] px-5 py-24 md:hidden">
        <SectionLabel>Inside the AE Telco museum</SectionLabel>

        <div className="space-y-28">
          {exhibitions.map((item, index) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8 }}
              className="space-y-10"
            >
              <ExhibitionText index={index} />
              <ExhibitionVisual index={index} />
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
}

function FinalRoom() {
  return (
    <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-brand-pink px-5 py-28 text-center sm:px-10">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15" />
        <div className="absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15" />
        <div className="absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="relative z-10 max-w-5xl"
      >
        <p className="mb-8 text-[10px] font-semibold uppercase tracking-[0.4em] text-white/70">
          End of exhibition — Beginning of something new
        </p>

        <h2 className="font-heading text-5xl font-semibold leading-[1.05] sm:text-7xl lg:text-8xl">
          Every connection
          <span className="block text-brand-navy">starts somewhere.</span>
        </h2>

        <p className="mx-auto mt-8 max-w-xl text-sm leading-8 text-white/80 sm:text-base">
          Your next chapter could begin with a conversation.
        </p>

        <Link
          href="/contact"
          className="mt-12 inline-flex items-center gap-4 rounded-full bg-brand-navy px-9 py-5 text-sm font-semibold text-white transition hover:bg-white hover:text-brand-navy"
        >
          Let's connect
          <ArrowUpRight size={19} />
        </Link>
      </motion.div>
    </section>
  );
}

function ExhibitionProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <>
      <motion.div
        style={{
          scaleX: scrollYProgress,
          transformOrigin: "left",
        }}
        className="fixed left-0 right-0 top-0 z-[100] h-[2px] bg-brand-pink"
      />

      {/* <div className="pointer-events-none fixed bottom-6 right-5 z-40 hidden flex-col items-center gap-3 rounded-full border border-white/10 bg-brand-navy/70 px-3 py-4 backdrop-blur-xl md:flex">
        <Radio size={15} className="text-brand-pink" />

        <span className="text-[8px] uppercase tracking-[0.2em] text-white/50 [writing-mode:vertical-rl]">
          Explore AE Telco
        </span>

        <MoveDown size={14} className="text-brand-pink" />
      </div> */}
    </>
  );
}

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <ExhibitionProgress />

      <main className="bg-brand-navy text-white">
        <Entrance />
        <HorizontalMuseum />
        <FinalRoom />
      </main>

      <Footer />
    </>
  );
}
