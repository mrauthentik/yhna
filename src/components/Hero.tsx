import Image from "next/image";
import {
  ArrowIcon,
  BrushUnderline,
  EyebrowPill,
  HighlightPill,
} from "./HeroPrimitives";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-84px)] items-center overflow-hidden bg-cream py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 md:px-10 lg:px-10 xl:px-16">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 xl:gap-12">
          {/* Left column: eyebrow pill, headline, subcopy, CTA */}
          <div className="max-w-[640px]">
            <div data-hero-item>
              <EyebrowPill icon="sun">Your Hope Nurturing Agency</EyebrowPill>
            </div>

            {/* 3-line editorial display headline */}
            <h1 className="mt-7 font-sans text-[clamp(2.15rem,4.1vw,3.95rem)] font-normal leading-[1.18] tracking-[-0.03em] text-ink">
              <span data-hero-item className="block sm:whitespace-nowrap">
                Fostering{" "}
                <BrushUnderline tone="gold" hero>
                  emotional
                </BrushUnderline>
              </span>

              <span data-hero-item className="mt-1.5 block sm:whitespace-nowrap">
                <HighlightPill tone="sky" hero className="-ml-1.5 sm:-ml-2">
                  wellness
                </HighlightPill>{" "}
                through
              </span>

              <span data-hero-item className="mt-1.5 block sm:whitespace-nowrap">
                creative{" "}
                <HighlightPill tone="gold" hero>
                  expression.
                </HighlightPill>
              </span>
            </h1>

            {/* Supporting copy */}
            <p
              data-hero-item
              className="mt-7 max-w-[440px] text-[15px] leading-[1.68] text-ink/75 sm:text-[15.5px]"
            >
              YHNA Therapy is a safe and expressive space where hope is revived,
              nurtured and strengthened — until it grows into personal clarity,
              peace and purpose.
            </p>

            {/* Primary outlined CTA button */}
            <div data-hero-item className="mt-9">
              <a
                href="#contact"
                className="group inline-flex items-center gap-4 rounded-[6px] border border-ink/70 bg-transparent px-6 py-3 text-[13.5px] font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-cream hover:shadow-[0_12px_28px_-14px_rgba(43,58,66,0.45)]"
              >
                <span>Reach out to us</span>
                <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Right column: Concentric circles + Founder portrait */}
          <div className="relative flex justify-center lg:justify-end">
            <div
              data-hero-rings-wrap
              className="relative aspect-square w-full max-w-[360px] sm:max-w-[450px] lg:max-w-[520px] xl:max-w-[560px]"
            >
              {/* Subtle soft surface glow at base */}
              <div
                aria-hidden="true"
                className="absolute bottom-[6%] left-1/2 h-10 w-[68%] -translate-x-1/2 rounded-full bg-ink/[0.06] blur-xl"
              />

              {/* Concentric ring 1 — outer */}
              <div
                aria-hidden="true"
                data-hero-ring
                data-hero-depth="-28"
                className="absolute inset-0 rounded-full border-[7px] border-ink/[0.11] md:border-[9px]"
              />

              {/* Concentric ring 2 — middle */}
              <div
                aria-hidden="true"
                data-hero-ring
                data-hero-depth="-14"
                className="absolute inset-[9%] rounded-full border-[7px] border-sky/40 md:border-[9px]"
              />

              {/* Concentric ring 3 — inner halo framing the portrait */}
              <div
                aria-hidden="true"
                data-hero-ring
                data-hero-depth="8"
                className="absolute inset-[18%] rounded-full border-[7px] border-gold/30 md:border-[9px]"
              />

              {/* Circular portrait centered inside the concentric rings */}
              <div
                data-hero-portrait
                data-hero-depth="20"
                className="absolute inset-[20.5%] overflow-hidden rounded-full border-[6px] border-cream bg-sky-pale shadow-[0_24px_56px_-22px_rgba(43,58,66,0.28)]"
              >
                <Image
                  src="/Juliana.jpeg"
                  alt="Afoneh Juliana, Founder & Creative Director of YHNA Therapy"
                  fill
                  preload
                  sizes="(max-width: 640px) 220px, (max-width: 1024px) 280px, 340px"
                  className="object-cover object-[50%_18%] transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
