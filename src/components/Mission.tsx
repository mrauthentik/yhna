import Image from "next/image";
import { BrushUnderline, EyebrowPill, HighlightPill } from "./HeroPrimitives";

const cards = [
  {
    index: "01",
    title: "Our Mission",
    body: "In a world where emotional health is often overlooked and emotional suppression has become normalised, YHNA Therapy exists to remind humanity that emotional stability is fundamental to overall well-being. We create safe, honest and expressive spaces through creative tools, intentional support and emotionally intelligent guidance rooted in truth, not pity.",
    pill: "bg-sky/25 text-ink/80",
    accentBorder: "group-hover:border-sky-deep/40",
    image: "/images/mission-conversation.jpg",
    alt: "Two people sharing a warm conversation over coffee",
  },
  {
    index: "02",
    title: "Our Vision",
    body: "To be a solid emotional wellness agency that transforms lives by empowering individuals to find hope in their darkest moments through creative expression.",
    pill: "bg-gold/25 text-ink/80",
    accentBorder: "group-hover:border-gold/60",
    image: "/images/mission-vision.jpg",
    alt: "Sunrise over a calm field at dawn",
  },
  {
    index: "03",
    title: "Our Mandate",
    body: "To foster emotional wellness through creative expression — in truth and compassionate presence. We are not saviours. We are companions willing to walk alongside individuals as they journey towards emotional wholeness.",
    pill: "bg-ink/[0.07] text-ink/80",
    accentBorder: "group-hover:border-ink/30",
    image: "/images/mission-mandate.jpg",
    alt: "Art supplies arranged for creative expression",
  },
];

export default function Mission() {
  return (
    <section
      id="promise"
      className="relative overflow-hidden border-t border-ink/[0.06] bg-sky-pale/45 py-20 md:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 md:px-10 lg:px-10 xl:px-16">
        {/* Section header */}
        <div className="max-w-[680px]">
          <div data-animate>
            <EyebrowPill icon="compass" className="bg-white/80">
              Mission, vision & mandate
            </EyebrowPill>
          </div>
          <h2
            data-text-reveal
            className="mt-6 font-sans text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.18] tracking-[-0.03em] text-ink"
          >
            <span className="block">
              What we <BrushUnderline tone="gold">stand</BrushUnderline>{" "}
              <HighlightPill tone="sky">for</HighlightPill>
            </span>
          </h2>
        </div>

        {/* 3-column uniform cards */}
        <div
          data-animate-stagger
          className="mt-12 grid gap-6 md:grid-cols-3 lg:mt-14"
        >
          {cards.map((card) => (
            <article
              key={card.title}
              className={`group flex flex-col overflow-hidden rounded-[14px] border border-ink/[0.09] bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_48px_-24px_rgba(43,58,66,0.2)] ${card.accentBorder}`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-7 md:p-8">
                <span
                  className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.06em] ${card.pill}`}
                >
                  {card.index}
                </span>
                <h3 className="mt-5 font-sans text-[21px] font-medium tracking-[-0.02em] text-ink">
                  {card.title}
                </h3>
                <p className="mt-3.5 text-[14.5px] leading-[1.7] text-ink/75">
                  {card.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
