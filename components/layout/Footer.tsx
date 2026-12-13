
import { ArrowUp, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const footerGroups = [
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Operators", href: "/operators" },
      { label: "Wholesale", href: "/wholesale" },
      { label: "Products", href: "/products" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Coverage", href: "/coverage" },
      { label: "Compliance", href: "/compliance" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-brand-navy px-6 pb-8 pt-16 text-white sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* MAIN FOOTER */}
        <div className="grid gap-12 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr]">

          {/* BRAND */}
          <div>
            <Link href="/" className="inline-flex">
              <Image
                src="/images/ae-telco-white-logo.png"
                alt="AE Telco"
                width={400}
                height={150}
                className="h-20 w-auto object-contain"
              />
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-white/45">
              Connecting businesses and communication networks
              through global telecommunications solutions.
            </p>
          </div>

          {/* LINKS */}
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-5 text-sm font-semibold text-white">
                {group.title}
              </h3>

              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/50 transition hover:text-brand-pink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col items-center justify-between gap-5 pt-7 sm:flex-row">
          <p className="text-center text-xs text-white/40">
            © 2026 AE Telco. All rights reserved.
          </p>

          <Link
            href="#"
            className="group flex items-center gap-2 text-xs font-medium text-white/60 transition hover:text-brand-pink"
          >
            Back to top
            <ArrowUp
              size={15}
              className="transition-transform group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>
    </footer>
  );
}
