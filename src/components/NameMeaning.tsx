import { EyebrowPill, HighlightPill } from "./HeroPrimitives";

const letters = [
  {
    letter: "Y",
    word: "Your",
    meaning:
      "Makes it personal. YHNA Therapy exists for individuals — not as a distant concept, but as a space they can identify with.",
    badge: "bg-sky/25 ring-sky/40 text-sky-deep",
    dot: "bg-sky",
  },
  {
    letter: "H",
    word: "Hope",
    meaning:
      "Our central focus. In a world filled with despair, confusion and emotional weight, hope becomes an anchor.",
    badge: "bg-gold/20 ring-gold/40 text-gold-deep",
    dot: "bg-gold",
  },
  {
    letter: "N",
    word: "Nurturing",
    meaning:
      "Reflects our process. Emotional growth requires patience, gentleness and consistency. We do not force healing; we nurture it.",
    badge: "bg-sky/25 ring-sky/40 text-sky-deep",
    dot: "bg-sky",
  },
  {
    letter: "A",
    word: "Agency",
    meaning:
      "Reflects structure, intention and responsibility. YHNA Therapy is organised, deliberate and purpose-driven.",
    badge: "bg-gold/20 ring-gold/40 text-gold-deep",
    dot: "bg-gold",
  },
];

export default function NameMeaning() {
  return (
    <section
      id="name"
      className="relative overflow-hidden border-t border-ink/[0.06] bg-cream py-20 md:py-24 lg:py-28"
    >
      {/* Subtle decorative concentric circles in background corner */}
      <div
        aria-hidden="true"
        data-parallax="42"
        className="pointer-events-none absolute -bottom-48 -left-48 h-[460px] w-[460px] rounded-full border-[6px] border-ink/[0.035]"
      />
      <div
        aria-hidden="true"
        data-parallax="-26"
        className="pointer-events-none absolute -bottom-32 -left-32 h-[330px] w-[330px] rounded-full border-[6px] border-gold/15"
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-6 md:px-10 lg:px-10 xl:px-16">
        {/* Section header */}
        <div className="max-w-[680px]">
          <div data-animate>
            <EyebrowPill icon="spark">The meaning behind our name</EyebrowPill>
          </div>
          <h2
            data-text-reveal
            className="mt-6 font-sans text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.18] tracking-[-0.03em] text-ink"
          >
            <span className="block">
              Four letters, one{" "}
              <HighlightPill tone="gold">promise</HighlightPill>
            </span>
          </h2>
        </div>

        {/* 4-column card grid */}
        <div
          data-animate-stagger
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4"
        >
          {letters.map((item) => (
            <article
              key={item.letter}
              className="group flex flex-col rounded-[14px] border border-ink/[0.09] bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-ink/20 hover:shadow-[0_20px_44px_-24px_rgba(43,58,66,0.18)] md:p-8"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`inline-flex h-16 w-16 items-center justify-center rounded-full font-sans text-[2rem] font-normal tracking-tight ring-[5px] transition-transform duration-300 group-hover:scale-105 ${item.badge}`}
                >
                  {item.letter}
                </span>
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full opacity-70 ${item.dot}`}
                />
              </div>

              <h3 className="mt-7 font-sans text-[20px] font-medium tracking-[-0.02em] text-ink">
                {item.word}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.68] text-ink/75">
                {item.meaning}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
