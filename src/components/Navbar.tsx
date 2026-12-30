"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const links = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Our Name", href: "#name" },
  { label: "Our Promise", href: "#promise" },
  { label: "Ways", href: "#ways" },
  { label: "Founder", href: "#founder" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? "border-b border-ink/[0.07] bg-cream/95 backdrop-blur-md"
          : "border-b border-transparent bg-cream"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-[1320px] items-center justify-between px-6 py-4 md:px-10 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:px-16 lg:py-5"
      >
        {/* Left: Brand logo */}
        <a
          href="#top"
          className="inline-flex items-center justify-self-start focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-deep rounded-md"
        >
          <Image
            src="/yhna_logo_trimmed.png"
            alt="YHNA Therapy"
            width={548}
            height={383}
            preload
            className="h-11 w-auto object-contain md:h-12"
          />
        </a>

        {/* Center: Navigation links */}
        <ul className="hidden items-center gap-7 justify-self-center lg:flex xl:gap-9">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="whitespace-nowrap text-[13.5px] font-medium text-ink/85 transition-colors hover:text-sky-deep"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Secondary link + Primary button */}
        <div className="hidden items-center gap-6 justify-self-end lg:flex">
          <a
            href="#contact"
            className="whitespace-nowrap text-[13.5px] font-medium text-ink/85 transition-colors hover:text-sky-deep"
          >
            Contact
          </a>
          <a
            href="#contact"
            className="whitespace-nowrap rounded-[6px] bg-ink px-6 py-2.5 text-[13.5px] font-medium text-cream transition-colors duration-200 hover:bg-sky-deep"
          >
            Reach out
          </a>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-3 lg:hidden">
          <a
            href="#contact"
            className="whitespace-nowrap rounded-[6px] bg-ink px-4 py-2 text-[13px] font-medium text-cream transition-colors hover:bg-sky-deep"
          >
            Reach out
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-ink/15 text-ink transition-colors hover:bg-ink/5"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              {open ? (
                <>
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      {open && (
        <div className="border-t border-ink/[0.08] bg-cream px-6 pb-6 pt-3 lg:hidden">
          <ul className="flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-2 py-2.5 text-[15px] font-medium text-ink/85 transition-colors hover:bg-sky-pale hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="block rounded-md px-2 py-2.5 text-[15px] font-medium text-ink/85 transition-colors hover:bg-sky-pale hover:text-ink"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
