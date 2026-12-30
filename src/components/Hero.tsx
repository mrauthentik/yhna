import Image from "next/image";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-24 pt-14 md:grid-cols-2 md:pt-20">
        <div>
          <p
            data-animate
            className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep"
          >
            Your Hope Nurturing Agency
          </p>
          <h1
            data-animate
            className="font-serif text-4xl font-medium leading-tight tracking-tight text-ink md:text-5xl lg:text-6xl"
          >
            Fostering Emotional Wellness Through{" "}
            <em className="text-sky-deep">Creative Expression</em>
          </h1>
          <p
            data-animate
            className="mt-8 max-w-xl text-lg leading-relaxed text-ink/70"
          >
            YHNA Therapy is a safe and expressive space where hope is revived,
            nurtured and strengthened — until it grows into personal clarity,
            peace and purpose.
          </p>
          <div
            data-animate
            className="mt-10 flex flex-col items-start gap-4 sm:flex-row"
          >
            <a
              href="#contact"
              className="rounded-full bg-sky-deep px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink"
            >
              Reach out to us
            </a>
            <a
              href="#about"
              className="rounded-full border border-ink/15 px-8 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-gold hover:text-gold-deep"
            >
              Our story
            </a>
          </div>
        </div>

        <div data-animate className="relative">
          <div
            aria-hidden
            className="absolute -right-4 -top-4 h-full w-full rounded-[2rem] border-2 border-gold/50"
          />
          <Image
            src="/images/hero-journal.jpg"
            alt="Hands journaling in a calm, sunlit space"
            width={720}
            height={860}
            priority
            className="relative h-[420px] w-full rounded-[2rem] object-cover shadow-xl md:h-[540px]"
          />
          <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white px-6 py-4 shadow-lg">
            <p className="font-serif text-lg font-semibold text-ink">
              Hope, nurtured.
            </p>
            <p className="text-xs text-ink/60">Not clinical — deeply human.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
