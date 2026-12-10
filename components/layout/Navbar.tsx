
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const links = [
  { label: "Operators", href: "/operators" },
  { label: "Wholesale", href: "/wholesale" },
  { label: "Products", href: "/products" },
  { label: "Coverage", href: "/#coverage", section: "coverage" },
  { label: "Compliance", href: "/compliance" },
  { label: "About", href: "/#about", section: "about" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const updateActiveSection = () => {
      if (window.location.pathname !== "/") {
        setActiveSection("");
        return;
      }

      const threshold = window.innerHeight * 0.35;

      const currentSection = links
        .filter((link) => link.section)
        .map((link) => ({
          id: link.section!,
          element: document.getElementById(link.section!),
        }))
        .filter(
          (item): item is { id: string; element: HTMLElement } =>
            item.element !== null,
        )
        .filter(
          (item) =>
            item.element.getBoundingClientRect().top <= threshold,
        )
        .sort(
          (a, b) =>
            b.element.getBoundingClientRect().top -
            a.element.getBoundingClientRect().top,
        )[0];

      setActiveSection(currentSection?.id ?? "");
    };

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4 lg:px-8">
      <div className="relative mx-auto max-w-7xl rounded-2xl border border-white/10 bg-brand-navy/85 shadow-lg shadow-black/10 backdrop-blur-xl">

        {/* MAIN NAVBAR */}
        <div className="flex min-h-[68px] items-center justify-between gap-3 px-4 py-2 sm:px-5 lg:px-6 xl:px-7">

          {/* LOGO */}
          <a href="/" className="flex shrink-0 items-center">
            <Image
              src="/images/ae-telco-white-logo.png"
              alt="AE Telco"
              width={400}
              height={150}
              priority
              className="h-12 w-auto object-contain sm:h-14 lg:h-16"
            />
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
            {links.map((link) => {
              const isActive = link.section === activeSection;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`group relative whitespace-nowrap py-2 text-sm font-medium transition-colors duration-300 ${
                    isActive
                      ? "text-brand-pink"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  {link.label}

                  <span
                    className={`absolute bottom-0 left-0 h-0.5 rounded-full bg-brand-pink transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* DESKTOP CTA */}
          <a
            href="/contact"
            className="hidden shrink-0 whitespace-nowrap rounded-full bg-brand-pink px-4 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-pink/20 lg:inline-flex xl:px-5"
          >
            Let's Connect →
          </a>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-[6px] rounded-xl border border-white/15 bg-white/5 transition hover:border-brand-pink/60 lg:hidden"
          >
            <span
              className={`h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${
                menuOpen ? "translate-y-[4px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${
                menuOpen ? "-translate-y-[8px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>

        {/* MOBILE DROPDOWN */}
        <div
          id="mobile-navigation"
          className={`grid transition-all duration-300 ease-in-out lg:hidden ${
            menuOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <nav className="flex flex-col gap-1 border-t border-white/10 px-4 py-3 sm:px-5">
              {links.map((link) => {
                const isActive = link.section === activeSection;

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={`rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-white/5 text-brand-pink"
                        : "text-white/75 hover:bg-white/5 hover:text-brand-pink"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}

              <a
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="mt-2 rounded-xl bg-brand-pink px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-brand-plum"
              >
                Let's Connect →
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
    // test
  );
}
