import { FaFacebookF, FaWhatsapp, FaYoutube } from "react-icons/fa6";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "The Meaning of YHNA", href: "#name" },
  { label: "Mission & Vision", href: "#promise" },
  { label: "Founder", href: "#founder" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  {
    label: "WhatsApp",
    href: "https://whatsapp.com/channel/0029VaCfLWK0LKZHM4TRDX3C",
    icon: FaWhatsapp,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1crnCKB8iK/",
    icon: FaFacebookF,
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@yhna.therapy",
    icon: FaYoutube,
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-[#f6fafd] pb-10 pt-16">
      <div className="mx-auto max-w-6xl px-6">
        {/* Top row: tagline + link column */}
        <div
          data-animate
          className="flex flex-col justify-between gap-10 md:flex-row md:items-start"
        >
          <p className="max-w-xs text-sm leading-relaxed text-ink/60">
            YHNA Therapy fosters emotional wellness through creative expression
            — a safe and expressive space where hope is revived, nurtured and
            strengthened.
          </p>
          <nav className="flex flex-col gap-2.5">
            {footerLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-ink/70 transition-colors hover:text-sky-deep"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        {/* CTA */}
        <a
          data-animate
          href="#contact"
          className="mt-12 inline-flex items-center gap-2 text-sm font-bold text-ink transition-colors hover:text-sky-deep"
        >
          Begin a conversation
          <span aria-hidden>→</span>
        </a>

        {/* Bottom row: giant wordmark + socials */}
        <div
          data-animate
          className="mt-14 flex items-end justify-between gap-6"
        >
          <p
            aria-hidden
            className="select-none font-serif text-[clamp(3.5rem,13vw,10rem)] font-semibold leading-[0.85] tracking-tight text-sky/50"
          >
            YHNA
            <span className="block text-gold/60">Therapy</span>
          </p>
          <div className="flex flex-col items-end gap-4 pb-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-ink/50 transition-colors hover:text-sky-deep"
              >
                <span className="flex h-4 w-5 items-center justify-center">
                  <s.icon size={15} className="block" />
                </span>
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <p className="mt-12 text-xs text-ink/40">
          © 2026 YHNA Therapy — Your Hope Nurturing Agency. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
