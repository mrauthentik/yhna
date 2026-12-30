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
      "I love the idea of using music and creative expression to communicate emotions and inspire hope. YHNA Therapy brings a meaningful perspective to creativity, reminding us that art can be a powerful way to express what words sometimes cannot.",
    name: "Olu Afoz",
    location: "Lagos, Nigeria",
    initials: "OA",
    avatarClass: "bg-sky/30 text-ink ring-sky/40",
  },
  {
    id: "t2",
    quote:
      "Deep Conversations 1.0 was an interesting and meaningful experience. It created room for honest discussions, different perspectives and reflections on issues we sometimes overlook. I particularly appreciated how comfortable and engaging the conversations were.",
    name: "Mijoymeh Joy",
    location: "Abuja, Nigeria",
    initials: "MJ",
    avatarClass: "bg-gold/25 text-ink ring-gold/40",
  },
  {
    id: "t3",
    quote:
      "I'm so glad I found YHNA. The work YHNA does has genuinely made a difference in my life, and I love the approach. It has been a meaningful experience for me, and I'd gladly recommend YHNA to anyone looking for support and encouragement.",
    name: "Uchenna Umoke",
    location: "Abuja, Nigeria",
    initials: "UU",
    avatarClass: "bg-sky-pale text-sky-deep ring-sky/35",
  },
  {
    id: "t4",
    quote:
      "One thing I particularly appreciate about YHNA Therapy is its use of music as a form of creative expression. The music carries meaningful messages, communicates emotions and offers encouragement in ways that words alone sometimes cannot. I love how the brand uses creativity to inspire hope, promote emotional awareness and connect with people on a deeper level. It is refreshing to see music being used for something so meaningful.",
    name: "Afevo Isaac",
    location: "Ondo, Nigeria",
    initials: "AI",
    avatarClass: "bg-gold/20 text-gold-deep ring-gold/35",
  },
  {
    id: "t5",
    quote:
      "What I appreciate about YHNA Therapy is the depth and thought behind its written works. The ideas encourage reflection and offer perspectives that can change how you approach everyday situations. It is more than just reading; it is an opportunity to learn and reflect.",
    name: "Braimoh Joseph",
    location: "Abuja, Nigeria",
    initials: "BJ",
    avatarClass: "bg-ink/[0.08] text-ink ring-ink/15",
  },
  {
    id: "t6",
    quote:
      "YHNA Therapy has been a beautiful gift, and I am genuinely grateful for its impact on my life. Through its weekly write-ups on stress management, mental health, surviving adulthood, self-prioritisation, embracing yourself, navigating life's pressures and lots more, I have gained valuable insights that encourage reflection, self-understanding and personal growth. I love how relatable, thoughtful and practical the contents are. I celebrate the heart, passion and intentionality behind this beautiful initiative. Thank you, YHNA Therapy, for being a gift that keeps giving.",
    name: "Peace Brown",
    location: "Port Harcourt, Nigeria",
    initials: "PB",
    avatarClass: "bg-sky/25 text-ink ring-sky/40",
  },
  {
    id: "t7",
    quote:
      "YHNA Therapy is building something meaningful. I appreciate the emphasis on emotional awareness, personal growth and creating a space where people can engage with important conversations. I look forward to seeing the brand grow and reach more people.",
    name: "Sanusi Aliyu",
    location: "Taraba, Nigeria",
    initials: "SA",
    avatarClass: "bg-gold/25 text-ink ring-gold/40",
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
            className="relative h-[530px] w-full max-w-[1060px] touch-pan-y select-none sm:h-[490px] lg:h-[510px] xl:h-[490px]"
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
                  className={`absolute left-1/2 top-1/2 flex w-[calc(100%-24px)] max-w-[400px] -translate-y-1/2 flex-col rounded-[10px] border bg-white p-7 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:p-8 lg:w-[310px] lg:max-w-none xl:w-[380px] ${positionStyle}`}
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

                  {/* Quote text (full quote on active card, tidy preview on flanking cards) */}
                  <p
                    className={`mt-5 leading-[1.66] transition-colors duration-500 ${
                      isActive
                        ? "text-[14.5px] text-ink/80 md:text-[15px]"
                        : "line-clamp-5 text-[13.5px] text-ink/60"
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
