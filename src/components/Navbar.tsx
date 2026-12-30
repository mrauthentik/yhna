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

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled || open
          ? "border-b border-ink/[0.08] bg-cream/95 backdrop-blur-md"
          : "border-b border-transparent bg-cream"
      }`}
    >
      <nav
        aria-label="Primary"
        data-nav-onload
        className="mx-auto flex max-w-[1320px] items-center justify-between px-6 py-4 md:px-10 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:px-10 lg:py-5 xl:px-16"
      >
        {/* Left: Brand logo */}
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="inline-flex items-center justify-self-start rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-deep"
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
                className="group relative whitespace-nowrap py-1 text-[13.5px] font-medium text-ink/85 transition-colors hover:text-ink"
              >
                {l.label}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 rounded-full bg-gold transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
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
            className="whitespace-nowrap rounded-[6px] bg-ink px-6 py-2.5 text-[13.5px] font-medium text-cream transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-deep hover:shadow-[0_10px_24px_-12px_rgba(74,168,221,0.7)]"
          >
            Reach out
          </a>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="whitespace-nowrap rounded-[6px] bg-ink px-4 py-2 text-[13px] font-medium text-cream transition-colors hover:bg-sky-deep"
          >
            Reach out
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-ink/15 bg-white/70 text-ink transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-deep"
          >
            <span className="sr-only">Toggle menu</span>
            <span className="flex h-4 w-5 flex-col items-center justify-between">
              <span
                className={`block h-[1.75px] w-full origin-center rounded-full bg-ink transition-all duration-300 ease-out ${
                  open ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[1.75px] w-full rounded-full bg-ink transition-all duration-200 ease-out ${
                  open ? "scale-x-0 opacity-0" : ""
                }`}
              />
              <span
                className={`block h-[1.75px] w-full origin-center rounded-full bg-ink transition-all duration-300 ease-out ${
                  open ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile backdrop */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 top-[77px] z-40 bg-ink/20 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* Mobile slide-down drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!open}
        className={`absolute left-0 right-0 top-full z-50 border-b border-ink/[0.08] bg-cream shadow-[0_24px_50px_-24px_rgba(43,58,66,0.22)] transition-all duration-300 ease-out lg:hidden ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-[1320px] px-6 pb-7 pt-3 md:px-10">
          <ul className="flex flex-col divide-y divide-ink/[0.06]">
            {links.map((l, idx) => (
              <li
                key={l.href}
                style={{ transitionDelay: open ? `${idx * 35}ms` : "0ms" }}
                className={`transition-all duration-300 ${
                  open ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
                }`}
              >
                <a
                  href={l.href}
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-3.5 text-[15.5px] font-medium text-ink/85 transition-colors hover:text-sky-deep"
                >
                  <span>{l.label}</span>
                  <span aria-hidden="true" className="text-ink/30">
                    →
                  </span>
                </a>
              </li>
            ))}
            <li
              style={{
                transitionDelay: open ? `${links.length * 35}ms` : "0ms",
              }}
              className={`transition-all duration-300 ${
                open ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
              }`}
            >
              <a
                href="#contact"
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-3.5 text-[15.5px] font-medium text-ink/85 transition-colors hover:text-sky-deep"
              >
                <span>Contact</span>
                <span aria-hidden="true" className="text-ink/30">
                  →
                </span>
              </a>
            </li>
          </ul>

          <div className="mt-5 pt-2">
            <a
              href="#contact"
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-center gap-3 rounded-[6px] border border-ink/70 bg-transparent px-6 py-3 text-[14px] font-semibold text-ink transition-colors hover:bg-ink hover:text-cream"
            >
              <span>Begin a conversation</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>

      {/* Whisper-thin GSAP scroll progress thread */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden bg-transparent"
      >
        <div
          data-scroll-progress
          className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-sky via-sky-deep to-gold"
        />
      </div>
    </header>
  );
}
