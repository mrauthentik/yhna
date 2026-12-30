const letters = [
  {
    letter: "Y",
    word: "Your",
    meaning:
      "Makes it personal. YHNA Therapy exists for individuals — not as a distant concept, but as a space they can identify with.",
    bg: "bg-sky-pale",
    accent: "text-sky-deep",
  },
  {
    letter: "H",
    word: "Hope",
    meaning:
      "Our central focus. In a world filled with despair, confusion and emotional weight, hope becomes an anchor.",
    bg: "bg-gold/15",
    accent: "text-gold-deep",
  },
  {
    letter: "N",
    word: "Nurturing",
    meaning:
      "Reflects our process. Emotional growth requires patience, gentleness and consistency. We do not force healing; we nurture it.",
    bg: "bg-sky-pale",
    accent: "text-sky-deep",
  },
  {
    letter: "A",
    word: "Agency",
    meaning:
      "Reflects structure, intention and responsibility. YHNA Therapy is organised, deliberate and purpose-driven.",
    bg: "bg-gold/15",
    accent: "text-gold-deep",
  },
];

export default function NameMeaning() {
  return (
    <section id="name" className="clip-slant-r pb-24 pt-28 md:pb-32 md:pt-36">
      <div className="mx-auto max-w-6xl px-6">
        <p
          data-animate
          className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep"
        >
          The meaning behind our name
        </p>
        <h2
          data-animate
          className="mt-4 max-w-2xl font-serif text-3xl font-medium tracking-tight text-ink md:text-5xl"
        >
          Four letters, one{" "}
          <span className="text-gold-deep">promise</span>
        </h2>

        <div
          data-animate-stagger
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {letters.map((item) => (
            <div
              key={item.letter}
              className={`rounded-3xl ${item.bg} p-8 transition-transform hover:-translate-y-1`}
            >
              <span
                className={`font-serif text-6xl font-semibold ${item.accent}`}
              >
                {item.letter}
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-ink">
                {item.word}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">
                {item.meaning}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
