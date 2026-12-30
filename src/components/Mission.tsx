import Image from "next/image";

const cards = [
  {
    title: "Our Mission",
    body: "In a world where emotional health is often overlooked and emotional suppression has become normalised, YHNA Therapy exists to remind humanity that emotional stability is fundamental to overall well-being. We create safe, honest and expressive spaces through creative tools, intentional support and emotionally intelligent guidance rooted in truth, not pity.",
    accent: "text-sky-deep",
    border: "border-sky/40",
    image: "/images/mission-conversation.jpg",
    alt: "Two people sharing a warm conversation over coffee",
  },
  {
    title: "Our Vision",
    body: "To be a solid emotional wellness agency that transforms lives by empowering individuals to find hope in their darkest moments through creative expression.",
    accent: "text-gold-deep",
    border: "border-gold/50",
    image: "/images/mission-vision.jpg",
    alt: "Sunrise over a calm field at dawn",
  },
  {
    title: "Our Mandate",
    body: "To foster emotional wellness through creative expression — in truth and compassionate presence. We are not saviours. We are companions willing to walk alongside individuals as they journey towards emotional wholeness.",
    accent: "text-ink",
    border: "border-ink/15",
    image: "/images/mission-mandate.jpg",
    alt: "Art supplies arranged for creative expression",
  },
];

export default function Mission() {
  return (
    <section
      id="promise"
      className="clip-slant-l bg-sky-pale pb-24 pt-28 md:pb-32 md:pt-36"
    >
      <div className="mx-auto max-w-6xl px-6">
        <p
          data-animate
          className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep"
        >
          Mission, vision & mandate
        </p>
        <h2
          data-animate
          className="mt-4 max-w-2xl font-serif text-3xl font-medium tracking-tight text-ink md:text-5xl"
        >
          What we stand <span className="text-sky-deep">for</span>
        </h2>

        <div
          data-animate-stagger
          className="mt-12 grid gap-6 md:grid-cols-3"
        >
          {cards.map((card) => (
            <div
              key={card.title}
              className={`overflow-hidden rounded-3xl border bg-white ${card.border}`}
            >
              <div className="relative h-48">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-8">
                <h3 className={`font-serif text-2xl font-semibold ${card.accent}`}>
                  {card.title}
                </h3>
                <p className="mt-4 leading-relaxed text-ink/75">{card.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
