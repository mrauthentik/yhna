import Image from "next/image";

const ways = [
  {
    title: "Writing & Storytelling",
    body: "Putting feelings into words is often the first step toward making sense of them.",
    image: "/images/ways-writing.jpg",
    alt: "Hands writing in a notebook",
  },
  {
    title: "Creative Arts",
    body: "Painting, music and making — channels for emotions that words cannot always hold.",
    image: "/images/ways-art.jpg",
    alt: "Colourful art supplies and creative tools",
  },
  {
    title: "Guided Conversation",
    body: "Meaningful, judgement-free dialogue where you are truly heard.",
    image: "/images/ways-conversation.jpg",
    alt: "Friends sharing a meaningful conversation",
  },
  {
    title: "Quiet Reflection",
    body: "Space to pause, breathe and reconnect with what you actually need.",
    image: "/images/ways-reflection.jpg",
    alt: "A calm meditation practice",
  },
];

export default function WaysWeShowUp() {
  return (
    <section id="ways" className="clip-slant-r bg-white pb-24 pt-28 md:pb-32 md:pt-36">
      <div className="mx-auto max-w-6xl px-6">
        <p
          data-animate
          className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep"
        >
          How we walk with you
        </p>
        <h2
          data-animate
          className="mt-4 max-w-2xl font-serif text-3xl font-medium tracking-tight text-ink md:text-5xl"
        >
          The ways we <span className="text-gold-deep">show up</span>
        </h2>
        <p
          data-animate
          className="mt-6 max-w-2xl leading-relaxed text-ink/70"
        >
          Creative expression is our language. Depending on where you are, we
          meet you through the tools that help you open up — never through
          pressure or performance.
        </p>

        <div
          data-animate-stagger
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {ways.map((way) => (
            <div
              key={way.title}
              className="group overflow-hidden rounded-3xl border border-ink/10 bg-cream transition-transform hover:-translate-y-1"
            >
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={way.image}
                  alt={way.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-lg font-semibold text-ink">
                  {way.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  {way.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
