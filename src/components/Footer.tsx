import Image from "next/image";

export default function Footer() {
  return (
    <footer className="clip-slant-r bg-ink pb-10 pt-20 text-cream">
      <div
        data-animate
        className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 text-center"
      >
        <a href="#top" className="flex items-center gap-3">
          <Image
            src="/yhna_logo.png"
            alt="YHNA Therapy logo"
            width={120}
            height={44}
            className="h-10 w-auto object-contain brightness-0 invert"
          />
        </a>
        <p className="max-w-md text-sm leading-relaxed text-cream/70">
          Your Hope Nurturing Agency — fostering emotional wellness through
          creative expression.
        </p>
        <div className="flex gap-6 text-sm">
          <a href="#about" className="text-cream/70 hover:text-sky">
            About
          </a>
          <a href="#promise" className="text-cream/70 hover:text-sky">
            Mission
          </a>
          <a href="#founder" className="text-cream/70 hover:text-sky">
            Founder
          </a>
          <a href="#contact" className="text-cream/70 hover:text-sky">
            Contact
          </a>
        </div>
        <p className="text-xs text-cream/50">
          © 2026 YHNA Therapy. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
