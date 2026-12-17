"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  MessageSquare,
  ShieldCheck,
  MessagesSquare,
  MessageCircle,
  LayoutDashboard,
  Smartphone,
  ArrowUpRight,
} from "lucide-react";

const products = [
  { id: "sms", name: "A2P SMS", icon: MessageSquare,
    description: "Reliable business messaging for notifications, alerts and customer communication." },
  { id: "otp", name: "OTP", icon: ShieldCheck,
    description: "Secure one-time password delivery to support user authentication and verification." },
  { id: "rcs", name: "RCS", icon: MessagesSquare,
    description: "Rich messaging experiences with interactive content and enhanced communication." },
  { id: "whatsapp", name: "WhatsApp Business API", icon: MessageCircle,
    description: "Connect with customers through business messaging on WhatsApp." },
  { id: "reseller", name: "Reseller Platform", icon: LayoutDashboard,
    description: "A platform for managing messaging services and reseller operations." },
  { id: "esim", name: "AE-SIM", icon: Smartphone,
    description: "Digital SIM solutions for flexible mobile connectivity." },
];

const COLUMNS = [167, 500, 833];

export default function ProductsSection() {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [chosen, setChosen] = useState(false); // visitor clicked or tapped
  const reduceMotion = useReducedMotion();

  // Move to the next product every 3 seconds until the visitor interacts
  useEffect(() => {
    if (hovering || focused || chosen || reduceMotion) return;
    const timer = setInterval(
      () => setActive((i) => (i + 1) % products.length),
      3000,
    );
    return () => clearInterval(timer);
  }, [hovering, focused, chosen, reduceMotion]);

  const current = products[active];
  const CurrentIcon = current.icon;
  const x = COLUMNS[active % 3];

  return (
    <section
      id="products"
      className="relative overflow-hidden bg-brand-navy px-6 py-28 text-white lg:px-10"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(#FFF 1px, transparent 1px), linear-gradient(90deg, #FFF 1px, transparent 1px)",
          backgroundSize: "55px 55px",
        }}
      />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-brand-plum/20 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="font-heading text-4xl font-semibold leading-tight md:text-6xl">
            One platform.
            <span className="block text-brand-pink">Multiple ways to connect.</span>
          </h2>
          <p className="mt-6 text-sm leading-7 text-white/55 md:text-base">
            Explore the technologies and solutions that power seamless business
            communication.
          </p>
        </div>

        {/* HUB: shows the active product */}
        <div className="flex flex-col items-center">
          <div className="flex h-36 w-36 items-center justify-center rounded-full border border-brand-pink/50 bg-brand-pink/10 shadow-[0_0_50px_rgba(231,52,118,0.25)]">
            <motion.div
              key={current.id}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-2 px-3 text-center"
            >
              <CurrentIcon size={34} className="text-brand-pink" />
              <span className="text-xs font-bold leading-tight">{current.name}</span>
            </motion.div>
          </div>
          <span className="mt-3 text-sm text-white/45">AE Telco</span>

          <svg
            viewBox="0 0 1000 55"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="hidden h-14 w-full lg:block"
            fill="none"
          >
            <path
              d="M500 0 V55 M167 55 V18 H833 V55"
              stroke="#E73476"
              strokeOpacity="0.25"
              strokeWidth="2"
            />
            <motion.path
              key={current.id}
              d={`M500 0 V18 H${x} V55`}
              stroke="#E73476"
              strokeWidth="4"
              initial={reduceMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6 }}
            />
          </svg>
        </div>

        {/* PRODUCT CARDS */}
        <div
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-0 lg:grid-cols-3"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        >
          {products.map((product, i) => {
            const Icon = product.icon;
            const isActive = active === i;

            return (
              <button
                key={product.id}
                type="button"
                onClick={() => { setActive(i); setChosen(true); }}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                aria-pressed={isActive}
                className={`relative rounded-2xl border p-6 text-left transition-all duration-300 ${
                  isActive
                    ? "-translate-y-1 border-brand-pink/70 bg-brand-pink/10 shadow-[0_0_30px_rgba(231,52,118,0.15)]"
                    : "border-white/10 bg-[#080D3D] hover:border-brand-pink/40"
                }`}
              >
                <div className="mb-5 flex items-center justify-between">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
                      isActive ? "bg-brand-pink text-white" : "bg-white/10 text-brand-pink"
                    }`}
                  >
                    <Icon size={23} />
                  </span>
                  <ArrowUpRight
                    size={20}
                    className={`transition-all ${isActive ? "text-brand-pink" : "text-white/20"}`}
                  />
                </div>
                <h3 className="font-heading text-lg font-semibold">{product.name}</h3>
                <p className={`mt-2 text-sm leading-6 ${isActive ? "text-white/85" : "text-white/45"}`}>
                  {product.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}