import Image from "next/image";

const links = [
  { label: "About", href: "#about" },
  { label: "Our Promise", href: "#promise" },
  { label: "Founder", href: "#founder" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-cream/90 backdrop-blur">
      <nav
        data-animate
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
      >
        <a href="#top" className="flex items-center gap-3">
          <Image
            src="/yhna_logo.png"
            alt="YHNA Therapy logo"
            width={120}
            height={44}
            className="h-14 w-auto object-contain"
            priority
          />
          <span className="hidden font-serif text-xl font-semibold tracking-tight sm:block">
            YHNA<span className="text-gold-deep"> Therapy</span>
          </span>
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-ink/70 transition-colors hover:text-gold-deep"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-sky-deep"
        >
          Begin a conversation
        </a>
      </nav>
    </header>
  );
}
