export default function Footer() {
  return (
    <footer className="bg-ink py-14 text-cream">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 text-center">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sky font-serif text-lg font-semibold text-ink">
            Y
          </span>
          <span className="font-serif text-xl font-semibold tracking-tight">
            YHNA<span className="text-gold"> Therapy</span>
          </span>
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
