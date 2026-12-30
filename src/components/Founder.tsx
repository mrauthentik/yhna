import Image from "next/image";
import { ArrowIcon, BrushUnderline, EyebrowPill } from "./HeroPrimitives";

export default function Founder() {
  return (
    <section
      id="founder"
      className="relative overflow-hidden border-t border-ink/[0.06] bg-cream py-20 md:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 md:px-10 lg:px-10 xl:px-16">
        <div className="grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 xl:gap-20">
          {/* Left column: Hero-signature concentric ring portrait */}
          <div className="relative flex justify-center lg:justify-start">
            <div
              data-rings
              className="relative aspect-square w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[470px]"
            >
              <div
                aria-hidden="true"
                className="absolute bottom-[6%] left-1/2 h-9 w-[66%] -translate-x-1/2 rounded-full bg-ink/[0.06] blur-xl"
              />
              <div
                aria-hidden="true"
                data-ring
                data-ring-depth="-24"
                className="absolute inset-0 rounded-full border-[7px] border-ink/[0.11] md:border-[8px]"
              />
              <div
                aria-hidden="true"
                data-ring
                data-ring-depth="-12"
                className="absolute inset-[9%] rounded-full border-[7px] border-sky/40 md:border-[8px]"
              />
              <div
                aria-hidden="true"
                data-ring
                data-ring-depth="8"
                className="absolute inset-[18%] rounded-full border-[7px] border-gold/30 md:border-[8px]"
              />
              <div
                data-image-reveal
                data-ring-depth="18"
                className="absolute inset-[20.5%] overflow-hidden rounded-full border-[6px] border-cream bg-sky-pale shadow-[0_24px_56px_-22px_rgba(43,58,66,0.28)]"
              >
                <Image
                  src="/Juliana.jpeg"
                  alt="Afoneh Juliana, Founder & Creative Director of YHNA Therapy"
                  fill
                  sizes="(max-width: 640px) 210px, (max-width: 1024px) 260px, 310px"
                  className="object-cover object-[50%_18%] transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>

          {/* Right column: Editorial founder bio */}
          <div className="max-w-[580px]">
            <div data-animate>
              <EyebrowPill icon="user">Meet the founder</EyebrowPill>
            </div>

            <h2
              data-text-reveal
              className="mt-6 font-sans text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.18] tracking-[-0.03em] text-ink"
            >
              <span className="block">
                Afoneh{" "}
                <BrushUnderline tone="gold">Juliana</BrushUnderline>
              </span>
            </h2>

            <p
              data-animate
              className="mt-4 inline-flex items-center rounded-full bg-sky/25 px-3.5 py-1 text-[12px] font-semibold uppercase tracking-[0.12em] text-sky-deep"
            >
              Founder & Creative Director
            </p>

            <div
              data-animate-stagger
              className="mt-7 space-y-4 text-[15px] leading-[1.72] text-ink/75 sm:text-[15.5px]"
            >
              <p>
                Afoneh Juliana is an educator, writer, Emotional Wellness
                Strategist, and creative enthusiast passionate about emotional
                wellness, personal development and the power of creative
                expression.
              </p>
              <p>
                Through her work in writing, music and meaningful conversations,
                she explores human experiences and promotes perspectives that
                encourage self-awareness, personal growth and emotional
                well-being.
              </p>
              <p>
                She leads YHNA Therapy with a vision to foster emotional
                wellness through creative expression — making meaningful
                conversations and resources accessible to individuals seeking
                growth, clarity and a deeper understanding of themselves.
              </p>
            </div>

            <div data-animate className="mt-9">
              <a
                href="#contact"
                className="group inline-flex items-center gap-4 rounded-[6px] border border-ink/70 bg-transparent px-6 py-3 text-[13.5px] font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-cream hover:shadow-[0_12px_28px_-14px_rgba(43,58,66,0.45)]"
              >
                <span>Begin a conversation</span>
                <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
