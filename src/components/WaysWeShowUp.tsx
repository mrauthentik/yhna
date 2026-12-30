import Image from "next/image";
import { EyebrowPill, HighlightPill } from "./HeroPrimitives";

const ways = [
  {
    index: "01",
    title: "Writing & Storytelling",
    body: "Putting feelings into words is often the first step toward making sense of them.",
    image: "/images/ways-writing.jpg",
    alt: "Hands writing in a notebook",
    dot: "bg-sky",
  },
  {
    index: "02",
    title: "Creative Arts",
    body: "Painting, music and making — channels for emotions that words cannot always hold.",
    image: "/images/ways-art.jpg",
    alt: "Colourful art supplies and creative tools",
    dot: "bg-gold",
  },
  {
    index: "03",
    title: "Guided Conversation",
    body: "Meaningful, judgement-free dialogue where you are truly heard.",
    image: "/images/ways-conversation.jpg",
    alt: "Friends sharing a meaningful conversation",
    dot: "bg-sky",
  },
  {
    index: "04",
    title: "Quiet Reflection",
    body: "Space to pause, breathe and reconnect with what you actually need.",
    image: "/images/ways-reflection.jpg",
    alt: "A calm meditation practice",
    dot: "bg-gold",
  },
];

export default function WaysWeShowUp() {
  return (
    <section
      id="ways"
      className="relative overflow-hidden border-t border-ink/[0.06] bg-white py-20 md:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 md:px-10 lg:px-10 xl:px-16">
        {/* Header row: editorial split matching Hero proportions */}
        <div className="grid items-end gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div>
            <div data-animate>
              <EyebrowPill icon="feather">How we walk with you</EyebrowPill>
            </div>
            <h2
              data-text-reveal
              className="mt-6 font-sans text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.18] tracking-[-0.03em] text-ink"
            >
              <span className="block">
                The ways we{" "}
                <HighlightPill tone="gold">show up</HighlightPill>
              </span>
            </h2>
          </div>

          <p
            data-animate
            className="max-w-[460px] text-[15px] leading-[1.7] text-ink/75 sm:text-[15.5px] lg:justify-self-end"
          >
            Creative expression is our language. Depending on where you are, we
            meet you through the tools that help you open up — never through
            pressure or performance.
          </p>
        </div>

        {/* 4-column card grid */}
        <div
          data-animate-stagger
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4"
        >
          {ways.map((way) => (
            <article
              key={way.title}
              className="group flex flex-col overflow-hidden rounded-[14px] border border-ink/[0.09] bg-cream/65 transition-all duration-300 hover:-translate-y-1.5 hover:border-ink/20 hover:bg-cream hover:shadow-[0_20px_44px_-24px_rgba(43,58,66,0.18)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-sky-pale/40">
                <Image
                  src={way.image}
                  alt={way.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold tracking-[0.08em] text-ink/45">
                    {way.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${way.dot}`}
                  />
                </div>
                <h3 className="mt-3.5 font-sans text-[18.5px] font-medium tracking-[-0.02em] text-ink">
                  {way.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.68] text-ink/75">
                  {way.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
