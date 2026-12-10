import { ArrowUp } from "lucide-react";
import Image from "next/image";
export default function Footer() {
  return (
    <footer className="bg-brand-navy px-6 py-8 text-white lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row">
        {/* BRAND */}
        <a href="/" className="inline-flex shrink-0 items-center">
          <Image
            src="/images/ae-telco-white-logo.png"
            alt="AE Telco"
            width={400}
            height={150}
            className="h-20 w-auto object-contain"
          />
        </a>

        {/* COPYRIGHT */}
        <p className="text-center text-xs text-white/40">
          © 2026 AE Telco. All rights reserved.
        </p>

        {/* BACK TO TOP */}
        <a
          href="#"
          className="group flex items-center gap-2 text-xs font-medium text-white/60 transition hover:text-brand-pink"
        >
          Back to top
          <ArrowUp
            size={15}
            className="transition-transform group-hover:-translate-y-1"
          />
        </a>
      </div>
    </footer>
  );
}
