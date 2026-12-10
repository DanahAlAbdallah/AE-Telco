import Image from "next/image";
export default function Navbar() {
  return (
    <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-3 lg:px-10">
      <a href="/" className="flex shrink-0 items-center">
        <Image
          src="/images/ae-telco-full-logo.png"
          alt="AE Telco"
          width={400}
          height={150}
          priority
          className="h-24 w-auto object-contain"
        />
      </a>

      <nav className="hidden items-center gap-8 text-sm text-white/75 md:flex">
        <a href="#about" className="transition hover:text-brand-pink">
          About
        </a>
        <a href="#products" className="transition hover:text-brand-pink">
          Products
        </a>
        <a href="#coverage" className="transition hover:text-brand-pink">
          Coverage
        </a>
        <a href="#contact" className="transition hover:text-brand-pink">
          Contact
        </a>
      </nav>

      <a
        href="#contact"
        className="rounded-full bg-brand-pink px-5 py-3 text-sm font-semibold transition hover:bg-brand-plum"
      >
        Let's Connect
      </a>
    </header>
  );
}
