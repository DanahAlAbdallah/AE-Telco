"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const links = [
  { label: "About", href: "#about" },
  { label: "Coverage", href: "#coverage" },
  { label: "Products", href: "#products" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  // DETECT THE CURRENT SECTION WHILE SCROLLING
  // DETECT THE CURRENT SECTION WHILE SCROLLING
  useEffect(() => {
    const updateActiveSection = () => {
      const threshold = window.innerHeight * 0.35;

      const currentSection = links
        .map((link) => ({
          id: link.href.substring(1),
          element: document.getElementById(link.href.substring(1)),
        }))
        .filter(
          (item): item is { id: string; element: HTMLElement } =>
            item.element !== null,
        )
        .filter((item) => item.element.getBoundingClientRect().top <= threshold)
        .sort(
          (a, b) =>
            b.element.getBoundingClientRect().top -
            a.element.getBoundingClientRect().top,
        )[0];

      setActiveSection(currentSection?.id ?? "");
    };

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 lg:px-8">
      <div className="relative mx-auto max-w-7xl rounded-2xl border border-white/10 bg-brand-navy/85 shadow-lg shadow-black/10 backdrop-blur-xl">
        {/* MAIN NAVBAR */}
        <div className="flex items-center justify-between px-5 py-2 lg:px-7">
          {/* LOGO */}
          <a href="/" className="flex shrink-0 items-center">
            <Image
              src="/images/ae-telco-white-logo.png"
              alt="AE Telco"
              width={400}
              height={150}
              priority
              className="h-16 w-auto object-contain"
            />
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-9 md:flex">
            {links.map((link) => {
              const isActive = activeSection === link.href.substring(1);

              return (
                <a
                  key={link.label}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`group relative py-2 text-sm font-medium transition-colors duration-300 ${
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
            href="#contact"
            className="hidden rounded-full bg-brand-pink px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-pink/20 md:inline-flex"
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
            className="flex h-11 w-11 flex-col items-center justify-center gap-[6px] rounded-xl border border-white/15 bg-white/5 transition hover:border-brand-pink/60 md:hidden"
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
          className={`grid transition-all duration-300 ease-in-out md:hidden ${
            menuOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <nav className="flex flex-col gap-1 border-t border-white/10 px-5 py-3">
              {links.map((link) => {
                const isActive = activeSection === link.href.substring(1);

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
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
                href="#contact"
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
  );
}
