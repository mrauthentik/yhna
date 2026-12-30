"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Testimonial = {
  id: string;
  quote: string;
  name: string;
  location: string;
  initials: string;
  avatarClass: string;
};

const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "I finally found a space where I could be honest about how I felt without feeling judged. The writing prompts and conversations helped me find clarity and peace again.",
    name: "Adaeze Okafor",
    location: "Lagos, Nigeria",
    initials: "AO",
    avatarClass: "bg-sky/30 text-ink ring-sky/40",
  },
  {
    id: "t2",
    quote:
      "YHNA Therapy gently reminded me that hope is not fragile — it can be rebuilt. Every conversation felt warm, grounded, and deeply intentional from the very first moment.",
    name: "Chidera Mensah",
    location: "Abuja, Nigeria",
    initials: "CM",
    avatarClass: "bg-gold/25 text-ink ring-gold/40",
  },
  {
    id: "t3",
    quote:
      "Through music and honest storytelling, I learned to put words to emotions I had carried for years. It genuinely feels like breathing easier after a long season.",
    name: "Toluwani Adeyemi",
    location: "Ibadan, Nigeria",
    initials: "TA",
    avatarClass: "bg-sky-pale text-sky-deep ring-sky/35",
  },
  {
    id: "t4",
    quote:
      "The community discussions feel real, compassionate, and never performative. Listening to others share openly gave me the courage to begin my own journey of growth.",
    name: "Zainab Ibrahim",
    location: "Port Harcourt, Nigeria",
    initials: "ZI",
    avatarClass: "bg-gold/20 text-gold-deep ring-gold/35",
  },
  {
    id: "t5",
    quote:
      "Afoneh Juliana leads with rare grace and emotional intelligence. Her written resources stayed with me long after reading and quietly shifted how I care for myself.",
    name: "Grace Nwachukwu",
    location: "London, UK",
    initials: "GN",
    avatarClass: "bg-ink/[0.08] text-ink ring-ink/15",
  },
];

function getRelativeOffset(index: number, active: number, total: number) {
  let diff = index - active;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export default function Testimonials() {
  const [active, setActive] = useState(1);
  const [paused, setPaused] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const total = testimonials.length;

  const goNext = useCallback(() => {
    setActive((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActive((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Calm auto-advance (paused on hover/focus or reduced motion)
  useEffect(() => {
    if (paused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(goNext, 5500);
    return () => window.clearInterval(timer);
  }, [paused, goNext]);

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    dragStartX.current = e.clientX;
  }

  function handlePointerUp(e: React.PointerEvent<HTMLDivElement>) {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) < 42) return;
    if (delta < 0) goNext();
    else goPrev();
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLElement>) {
    if (e.key === "ArrowRight") goNext();
    else if (e.key === "ArrowLeft") goPrev();
  }

  return (
    <section
      id="testimonials"
      aria-label="Testimonials"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative overflow-x-clip border-t border-ink/[0.06] bg-white py-20 md:py-24 lg:py-28"
    >
      {/* Subtle decorative concentric backdrop ring echoing site motif */}
      <div
        aria-hidden="true"
        data-parallax="30"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/[0.035]"
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-6 md:px-10 lg:px-10 xl:px-16">
        {/* Centered header matching reference image */}
        <div className="mx-auto max-w-2xl text-center">
          <p
            data-animate
            className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-ink/55"
          >
            Testimonials
          </p>
          <h2
            data-animate
            className="mt-3 font-serif text-[clamp(1.95rem,3.6vw,2.85rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-ink"
          >
            What Our Clients Say!
          </h2>
        </div>

        {/* 3-card spotlight carousel stage */}
        <div
          data-animate
          className="relative mx-auto mt-12 flex items-center justify-center md:mt-14"
        >
          {/* Previous button */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous testimonial"
            className="absolute left-0 top-1/2 z-40 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ink/[0.08] bg-white text-ink/75 shadow-[0_10px_28px_-10px_rgba(43,58,66,0.22)] transition-all duration-200 hover:scale-105 hover:border-sky/45 hover:text-sky-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-deep md:flex lg:left-2"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M12.5 4.5 7 10l5.5 5.5" />
            </svg>
          </button>

          {/* Animated circular card deck */}
          <div
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => {
              dragStartX.current = null;
            }}
            className="relative h-[320px] w-full max-w-[1040px] touch-pan-y select-none sm:h-[300px] md:h-[330px]"
          >
            {testimonials.map((item, idx) => {
              const offset = getRelativeOffset(idx, active, total);
              const isActive = offset === 0;
              const isAdjacent = Math.abs(offset) === 1;

              let positionStyle = "";
              if (isActive) {
                positionStyle =
                  "translate-x-[-50%] scale-100 opacity-100 z-30 shadow-[0_26px_64px_-24px_rgba(43,58,66,0.18)] border-ink/[0.06]";
              } else if (offset === -1) {
                positionStyle =
                  "hidden lg:flex translate-x-[-148%] scale-[0.86] opacity-70 z-20 shadow-[0_14px_34px_-20px_rgba(43,58,66,0.14)] border-ink/[0.05] cursor-pointer hover:opacity-90";
              } else if (offset === 1) {
                positionStyle =
                  "hidden lg:flex translate-x-[48%] scale-[0.86] opacity-70 z-20 shadow-[0_14px_34px_-20px_rgba(43,58,66,0.14)] border-ink/[0.05] cursor-pointer hover:opacity-90";
              } else if (offset < -1) {
                positionStyle =
                  "hidden lg:flex translate-x-[-210%] scale-[0.76] opacity-0 z-10 pointer-events-none";
              } else {
                positionStyle =
                  "hidden lg:flex translate-x-[110%] scale-[0.76] opacity-0 z-10 pointer-events-none";
              }

              return (
                <article
                  key={item.id}
                  onClick={() => {
                    if (isAdjacent) setActive(idx);
                  }}
                  aria-hidden={!isActive && !isAdjacent}
                  className={`absolute left-1/2 top-1/2 flex w-[calc(100%-24px)] max-w-[390px] -translate-y-1/2 flex-col rounded-[10px] border bg-white p-7 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:p-8 lg:w-[300px] lg:max-w-none xl:w-[360px] ${positionStyle}`}
                >
                  {/* Quote mark icon styled in YHNA sky-deep */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 36 28"
                    fill="currentColor"
                    className={`shrink-0 text-sky-deep transition-all duration-500 ${
                      isActive ? "h-8 w-8 opacity-100" : "h-6 w-6 opacity-80"
                    }`}
                  >
                    <path d="M0 28V16.8C0 11.2 1.35 6.9 4.05 3.9C6.8 0.9 10.7 -0.35 15.75 0.15L14.4 5.85C11.7 5.7 9.75 6.45 8.55 8.1C7.4 9.7 6.82 11.85 6.82 14.55H14.4V28H0ZM20.7 28V16.8C20.7 11.2 22.05 6.9 24.75 3.9C27.5 0.9 31.4 -0.35 36 0.15L34.65 5.85C31.95 5.7 30 6.45 28.8 8.1C27.65 9.7 27.08 11.85 27.08 14.55H34.65V28H20.7Z" />
                  </svg>

                  {/* Quote text */}
                  <p
                    className={`mt-5 leading-[1.68] transition-colors duration-500 ${
                      isActive
                        ? "text-[14.5px] text-ink/80 md:text-[15px]"
                        : "text-[13.5px] text-ink/60"
                    }`}
                  >
                    {item.quote}
                  </p>

                  {/* Subtle horizontal divider matching reference card */}
                  <div className="my-5 h-px w-full bg-ink/[0.08]" />

                  {/* Author row */}
                  <div className="flex items-center gap-3.5">
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-serif text-[13.5px] font-semibold ring-2 ${item.avatarClass}`}
                    >
                      {item.initials}
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate font-serif text-[16px] font-semibold leading-snug text-ink">
                        {item.name}
                      </h3>
                      <p className="truncate text-[12.5px] text-ink/55">
                        {item.location}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Next button */}
          <button
            type="button"
            onClick={goNext}
            aria-label="Next testimonial"
            className="absolute right-0 top-1/2 z-40 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ink/[0.08] bg-white text-ink/75 shadow-[0_10px_28px_-10px_rgba(43,58,66,0.22)] transition-all duration-200 hover:scale-105 hover:border-sky/45 hover:text-sky-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-deep md:flex lg:right-2"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M7.5 4.5 13 10l-5.5 5.5" />
            </svg>
          </button>
        </div>

        {/* Pagination dots + mobile prev/next */}
        <div className="mt-8 flex items-center justify-center gap-4 md:mt-10">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous testimonial"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-white text-ink/70 shadow-sm transition-colors hover:border-sky/40 hover:text-sky-deep md:hidden"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M12.5 4.5 7 10l5.5 5.5" />
            </svg>
          </button>

          <div
            role="tablist"
            aria-label="Choose testimonial"
            className="flex items-center gap-2.5"
          >
            {testimonials.map((item, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View testimonial from ${item.name}`}
                  onClick={() => setActive(idx)}
                  className={`h-2 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-deep focus-visible:ring-offset-2 ${
                    isActive
                      ? "w-5 bg-sky-deep"
                      : "w-2 bg-ink/[0.18] hover:bg-ink/35"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next testimonial"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-white text-ink/70 shadow-sm transition-colors hover:border-sky/40 hover:text-sky-deep md:hidden"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M7.5 4.5 13 10l-5.5 5.5" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
