import Image from "next/image";
import { EyebrowPill, HighlightPill } from "./HeroPrimitives";
import {
  CommunityEngagementSvg,
  DeepConversationsSvg,
} from "./WaysSvgs";

const ways = [
  {
    index: "01",
    title: "Book Writing and Publishing",
    body: "Creating books and written resources that encourage emotional awareness, reflection and personal development.",
    image: "/images/ways-writing.jpg",
    alt: "Hands writing in a notebook",
    dot: "bg-sky",
    span: "lg:col-span-2",
  },
  {
    index: "02",
    title: "Music and Creative Expression",
    body: "Creating meaningful music that communicates emotions, inspires hope and promotes emotional well-being.",
    image: "/images/ways-art.jpg",
    alt: "Colourful art supplies and creative tools",
    dot: "bg-gold",
    span: "lg:col-span-2",
  },
  {
    index: "03",
    title: "Deep Conversations",
    body: "Organising interactive conversations and discussions around emotional experiences, relationships, personal growth and everyday life.",
    svg: "conversations" as const,
    dot: "bg-sky",
    span: "lg:col-span-2",
  },
  {
    index: "04",
    title: "Emotional Wellness Education",
    body: "Sharing informative and engaging content that promotes emotional awareness, self-understanding and healthier perspectives on life.",
    image: "/images/about-letter.jpg",
    alt: "Reflective writing on a page for emotional wellness education",
    dot: "bg-gold",
    span: "lg:col-span-3",
  },
  {
    index: "05",
    title: "Community Engagement",
    body: "Building a community where people can connect, share perspectives and engage with conversations that encourage emotional growth and well-being.",
    svg: "community" as const,
    dot: "bg-sky",
    span: "sm:col-span-2 lg:col-span-3",
  },
];

export default function WaysWeShowUp() {
  return (
    <section
      id="ways"
      className="relative overflow-x-clip border-t border-ink/[0.06] bg-white py-20 md:py-24 lg:py-28"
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

        {/* Balanced 5-card bento grid (3 on top row, 2 equal wider cards below) */}
        <div
          data-animate-stagger
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-6"
        >
          {ways.map((way, idx) => (
            <article
              key={way.title}
              className={`group flex flex-col overflow-hidden rounded-[14px] border border-ink/[0.09] bg-cream/65 transition-all duration-300 hover:-translate-y-1.5 hover:border-ink/20 hover:bg-cream hover:shadow-[0_20px_44px_-24px_rgba(43,58,66,0.18)] ${way.span}`}
            >
              <div className="relative h-48 w-full overflow-hidden bg-sky-pale/40 sm:h-52">
                {way.svg === "conversations" ? (
                  <DeepConversationsSvg />
                ) : way.svg === "community" ? (
                  <CommunityEngagementSvg />
                ) : (
                  <Image
                    src={way.image!}
                    alt={way.alt!}
                    fill
                    sizes={
                      idx < 3
                        ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        : "(max-width: 1024px) 100vw, 50vw"
                    }
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                )}
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold tracking-[0.08em] text-ink/45">
                    {way.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${way.dot}`}
                  />
                </div>
                <h3 className="mt-3.5 font-sans text-[19px] font-medium tracking-[-0.02em] text-ink">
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
