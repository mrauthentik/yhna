export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 pb-24 pt-16 text-center md:pt-28">
        <p
          data-animate
          className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep"
        >
          Your Hope Nurturing Agency
        </p>
        <h1
          data-animate
          className="mx-auto max-w-3xl font-serif text-4xl font-medium leading-tight tracking-tight text-ink md:text-6xl"
        >
          Fostering Emotional Wellness Through{" "}
          <em className="text-sky-deep">Creative Expression</em>
        </h1>
        <p
          data-animate
          className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-ink/70"
        >
          YHNA Therapy is a safe and expressive space where hope is revived,
          nurtured and strengthened — until it grows into personal clarity,
          peace and purpose.
        </p>
        <div
          data-animate
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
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
    </section>
  );
}
