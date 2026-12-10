"use client";

import { useState } from "react";
import {
  MessageSquare,
  ShieldCheck,
  MessagesSquare,
  MessageCircle,
  LayoutDashboard,
  Smartphone,
  Network,
  ArrowUpRight,
} from "lucide-react";

const products = [
  {
    id: "sms",
    number: "01",
    name: "A2P SMS",
    description:
      "Reliable business messaging for notifications, alerts and customer communication.",
    icon: MessageSquare,
  },
  {
    id: "otp",
    number: "02",
    name: "OTP",
    description:
      "Secure one-time password delivery to support user authentication and verification.",
    icon: ShieldCheck,
  },
  {
    id: "rcs",
    number: "03",
    name: "RCS",
    description:
      "Rich messaging experiences with interactive content and enhanced communication.",
    icon: MessagesSquare,
  },
  {
    id: "whatsapp",
    number: "04",
    name: "WhatsApp Business API",
    description:
      "Connect with customers through business messaging on WhatsApp.",
    icon: MessageCircle,
  },
  {
    id: "reseller",
    number: "05",
    name: "Reseller Platform",
    description:
      "A platform for managing messaging services and reseller operations.",
    icon: LayoutDashboard,
  },
  {
    id: "esim",
    number: "06",
    name: "AE-SIM",
    description: "Digital SIM solutions for flexible mobile connectivity.",
    icon: Smartphone,
  },
];

export default function ProductsSection() {
  const [activeProduct, setActiveProduct] = useState(products[0]);

  return (
    <section
      id="products"
      className="relative overflow-hidden bg-brand-navy px-6 py-28 text-white lg:px-10"
    >
      {/* BACKGROUND GRID */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.08]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(#FFFFFF 1px, transparent 1px), linear-gradient(90deg, #FFFFFF 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
      </div>

      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-brand-plum/20 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* SECTION INTRO */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-brand-pink">
            Our ecosystem
          </p>

          <h2 className="font-heading text-4xl font-semibold leading-tight md:text-6xl">
            One platform.
            <span className="block text-brand-pink">
              Multiple ways to connect.
            </span>
          </h2>

          <p className="mt-6 text-sm leading-7 text-white/55 md:text-base">
            Explore the technologies and solutions that power seamless business
            communication.
          </p>
        </div>

        {/* CENTRAL NETWORK HUB */}
        {/* CENTRAL NETWORK HUB */}
        <div className="relative mx-auto flex flex-col items-center">
          <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-brand-pink/50 bg-brand-pink/10 shadow-[0_0_50px_rgba(231,52,118,0.2)]">
            <div className="absolute inset-2 animate-pulse rounded-full border border-brand-pink/30" />

            <div className="flex flex-col items-center gap-1">
              <Network size={30} className="text-brand-pink" />
              <span className="text-xs font-bold tracking-widest">
                AE TELCO
              </span>
            </div>
          </div>

          <span className="mt-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/35">
            Connected solutions
          </span>

          {/* NETWORK CONNECTION LINES */}
          <svg
            viewBox="0 0 1000 55"
            preserveAspectRatio="none"
            className="h-14 w-full max-w-4xl"
          >
            <path
              d="M500 0 V18 H167 V55 M500 18 V55 M833 18 H500 M833 18 V55"
              fill="none"
              stroke="#E73476"
              strokeWidth="2"
              strokeOpacity="0.55"
            />

            {[167, 500, 833].map((x) => (
              <circle key={x} cx={x} cy="55" r="4" fill="#E73476" />
            ))}
          </svg>
        </div>

        {/* PRODUCT NODES */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
            const Icon = product.icon;
            const isActive = activeProduct.id === product.id;

            return (
              <button
                key={product.id}
                type="button"
                onClick={() => setActiveProduct(product)}
                onMouseEnter={() => setActiveProduct(product)}
                onFocus={() => setActiveProduct(product)}
                aria-pressed={isActive}
                className={`group relative overflow-hidden rounded-2xl border p-6 text-left transition-all duration-300 ${
                  isActive
                    ? "border-brand-pink/70 bg-brand-pink/[0.10] shadow-[0_0_30px_rgba(231,52,118,0.15)] -translate-y-1"
                    : "border-white/10 bg-[#080D3D] hover:border-brand-pink/40 hover:bg-[#10164B]"
                }`}
              >
                {/* TOP ROW */}
                <div className="mb-8 flex items-center justify-between">
                  <span className="font-mono text-xs text-white/30">
                    / {product.number}
                  </span>

                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isActive
                          ? "animate-pulse bg-brand-pink shadow-[0_0_10px_#E73476]"
                          : "bg-white/20"
                      }`}
                    />
                    <span className="font-mono text-[9px] uppercase tracking-widest text-white/30">
                      {isActive ? "Active" : "Connected"}
                    </span>
                  </div>
                </div>

                {/* PRODUCT ICON */}
                <div
                  className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
                    isActive
                      ? "bg-brand-pink text-white"
                      : "bg-white/10 text-brand-pink group-hover:bg-brand-plum"
                  }`}
                >
                  <Icon size={23} />
                </div>

                <h3 className="font-heading text-lg font-semibold text-white">
                  {product.name}
                </h3>

                <p
                  className={`mt-2 text-sm leading-6 transition-colors duration-300 ${
                    isActive ? "text-white/85" : "text-white/45"
                  }`}
                >
                  {product.description}
                </p>

                {/* ACTIVE INDICATOR */}
                <div
                  className={`absolute bottom-0 left-0 h-[2px] transition-all duration-500 ${
                    isActive ? "w-full bg-brand-pink" : "w-0"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
