import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-84px)] items-center overflow-hidden bg-cream py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 md:px-10 lg:px-16">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 xl:gap-12">
          {/* Left column: eyebrow pill, headline, subcopy, CTA */}
          <div className="max-w-[640px]">
            {/* Compact pill eyebrow (echoes reference pill slot above H1) */}
            <div className="inline-flex items-center gap-2 rounded-full bg-ink/[0.06] px-3.5 py-1.5 text-[11.5px] font-medium tracking-[0.03em] text-ink/80">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5 text-gold-deep"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>
              <span>Your Hope Nurturing Agency</span>
            </div>

            {/* 3-line editorial display headline */}
            <h1 className="mt-7 font-sans text-[clamp(2.25rem,4.35vw,4rem)] font-normal leading-[1.18] tracking-[-0.03em] text-ink">
              <span className="block sm:whitespace-nowrap">
                Fostering{" "}
                <span className="relative inline-block">
                  emotional
                  {/* Hand-drawn gold brush underline */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 220 22"
                    fill="none"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute -bottom-1.5 left-0 h-[14px] w-full text-gold sm:-bottom-2 sm:h-[16px]"
                  >
                    <path
                      d="M3 10.5C46 5.5 148 3.8 217 8.5"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M14 16.2C64 12.2 152 11.4 205 14.4"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      opacity="0.7"
                    />
                  </svg>
                </span>
              </span>

              <span className="mt-1.5 block sm:whitespace-nowrap">
                <span className="-ml-1.5 inline-flex items-center rounded-full bg-sky/35 px-3.5 pb-[0.11em] pt-[0.03em] leading-[1.02] sm:-ml-2 sm:px-4">
                  wellness
                </span>{" "}
                through
              </span>

              <span className="mt-1.5 block sm:whitespace-nowrap">
                creative{" "}
                <span className="inline-flex items-center rounded-full bg-gold/25 px-3.5 pb-[0.11em] pt-[0.03em] leading-[1.02] sm:px-4">
                  expression.
                </span>
              </span>
            </h1>

            {/* Supporting copy */}
            <p className="mt-7 max-w-[440px] text-[15px] leading-[1.68] text-ink/75 sm:text-[15.5px]">
              YHNA Therapy is a safe and expressive space where hope is revived,
              nurtured and strengthened — until it grows into personal clarity,
              peace and purpose.
            </p>

            {/* Primary outlined CTA button */}
            <div className="mt-9">
              <a
                href="#contact"
                className="group inline-flex items-center gap-4 rounded-[6px] border border-ink/70 bg-transparent px-6 py-3 text-[13.5px] font-semibold text-ink transition-all duration-200 hover:border-ink hover:bg-ink hover:text-cream"
              >
                <span>Reach out to us</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                >
                  <path d="M4 10h12" />
                  <path d="m11 5 5 5-5 5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right column: Concentric circles + Founder portrait */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative aspect-square w-full max-w-[360px] sm:max-w-[450px] lg:max-w-[520px] xl:max-w-[560px]">
              {/* Subtle soft surface glow at base (echoes reference floor disc) */}
              <div
                aria-hidden="true"
                className="absolute bottom-[6%] left-1/2 h-10 w-[68%] -translate-x-1/2 rounded-full bg-ink/[0.06] blur-xl"
              />

              {/* Concentric ring 1 — outer */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border-[7px] border-ink/[0.11] md:border-[9px]"
              />

              {/* Concentric ring 2 — middle */}
              <div
                aria-hidden="true"
                className="absolute inset-[9%] rounded-full border-[7px] border-sky/40 md:border-[9px]"
              />

              {/* Concentric ring 3 — inner halo framing the portrait */}
              <div
                aria-hidden="true"
                className="absolute inset-[18%] rounded-full border-[7px] border-gold/30 md:border-[9px]"
              />

              {/* Circular portrait centered inside the concentric rings */}
              <div className="absolute inset-[20.5%] overflow-hidden rounded-full border-[6px] border-cream bg-sky-pale shadow-[0_24px_56px_-22px_rgba(43,58,66,0.28)]">
                <Image
                  src="/Juliana.jpeg"
                  alt="Afoneh Juliana, Founder & Creative Director of YHNA Therapy"
                  fill
                  preload
                  sizes="(max-width: 640px) 220px, (max-width: 1024px) 280px, 340px"
                  className="object-cover object-[50%_18%]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
