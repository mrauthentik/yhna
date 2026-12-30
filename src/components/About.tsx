import Image from "next/image";
import { BrushUnderline, EyebrowPill, HighlightPill } from "./HeroPrimitives";

const paragraphs = [
  "YHNA Therapy stands for Your Hope Nurturing Agency. It is a model of emotional wellness, a vision, a mission and a movement born out of a passion to see individuals emotionally sound and whole.",
  "It is designed for individuals who feel stuck, wounded, silenced or overwhelmed — including those carrying emotional weight they may not know how to articulate.",
  "We blend emotional intelligence with intentional listening, faith, creativity and deep compassion. Our approach prioritises presence, understanding and honesty over pressure or performance.",
  "YHNA Therapy is not clinical therapy. Rather, it is a non-clinical emotional wellness framework that encourages self-discovery, emotional awareness, personal growth and the rediscovery of inner strength.",
  "At its core, we believe that hope is not weak. When nurtured with care, hope becomes a powerful tool for healing, growth and restoration.",
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-x-clip border-t border-ink/[0.06] bg-white py-20 md:py-24 lg:py-28"
    >
      {/* Subtle concentric arc accent echoing the Hero motif */}
      <div
        aria-hidden="true"
        data-parallax="-40"
        className="pointer-events-none absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full border-[6px] border-ink/[0.03]"
      />
      <div
        aria-hidden="true"
        data-parallax="26"
        className="pointer-events-none absolute -right-28 -top-28 h-[320px] w-[320px] rounded-full border-[6px] border-sky/15"
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-6 md:px-10 lg:px-10 xl:px-16">
        {/* Section header */}
        <div className="max-w-[700px]">
          <div data-animate>
            <EyebrowPill icon="heart">About us</EyebrowPill>
          </div>
          <h2
            data-text-reveal
            className="mt-6 font-sans text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.18] tracking-[-0.03em] text-ink"
          >
            <span className="block">
              A space where{" "}
              <BrushUnderline tone="gold">hope</BrushUnderline> is
            </span>
            <span className="mt-1.5 block">
              <HighlightPill tone="sky" className="-ml-1.5 sm:-ml-2">
                revived and nurtured
              </HighlightPill>
            </span>
          </h2>
        </div>

        {/* Content split */}
        <div className="mt-12 grid items-start gap-12 lg:mt-14 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14 xl:gap-20">
          {/* Editorial sticky framed image (glides smoothly beside story on desktop) */}
          <div className="relative mx-auto w-full max-w-[420px] lg:sticky lg:top-28 lg:mx-0 lg:max-w-none lg:self-start">
            <div
              aria-hidden="true"
              data-parallax="-18"
              className="absolute -bottom-3.5 -left-3.5 h-full w-full rounded-[16px] border-[2px] border-sky/40"
            />
            <div
              data-image-reveal
              className="relative overflow-hidden rounded-[14px] border border-ink/[0.08] bg-cream shadow-[0_24px_56px_-26px_rgba(43,58,66,0.2)]"
            >
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/images/about-letter.jpg"
                  alt="A letter being written by hand"
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Verbatim editorial copy */}
          <div className="flex flex-col">
            <p
              data-animate
              className="text-[17px] font-normal leading-[1.68] tracking-[-0.01em] text-ink/90 sm:text-[18.5px]"
            >
              {paragraphs[0]}
            </p>

            <div
              data-animate-stagger
              className="mt-8 grid gap-x-8 gap-y-7 border-t border-ink/[0.08] pt-8 sm:grid-cols-2"
            >
              {paragraphs.slice(1).map((p, i) => (
                <div key={i} className="flex flex-col gap-2.5">
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold tracking-wider ${
                      i % 2 === 0
                        ? "bg-sky/25 text-ink/80"
                        : "bg-gold/25 text-ink/80"
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <p className="text-[15px] leading-[1.7] text-ink/75">{p}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
