import Image from "next/image";

const paragraphs = [
  "YHNA Therapy stands for Your Hope Nurturing Agency. It is a model of emotional wellness, a vision, a mission and a movement born out of a passion to see individuals emotionally sound and whole.",
  "It is designed for individuals who feel stuck, wounded, silenced or overwhelmed — including those carrying emotional weight they may not know how to articulate.",
  "We blend emotional intelligence with intentional listening, faith, creativity and deep compassion. Our approach prioritises presence, understanding and honesty over pressure or performance.",
  "YHNA Therapy is not clinical therapy. Rather, it is a non-clinical emotional wellness framework that encourages self-discovery, emotional awareness, personal growth and the rediscovery of inner strength.",
  "At its core, we believe that hope is not weak. When nurtured with care, hope becomes a powerful tool for healing, growth and restoration.",
];

export default function About() {
  return (
    <section id="about" className="clip-slant-l bg-white pb-24 pt-28 md:pb-32 md:pt-36">
      <div className="mx-auto max-w-6xl px-6">
        <p
          data-animate
          className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep"
        >
          About us
        </p>
        <h2
          data-animate
          className="mt-4 max-w-2xl font-serif text-3xl font-medium tracking-tight text-ink md:text-5xl"
        >
          A space where hope is{" "}
          <span className="text-sky-deep">revived and nurtured</span>
        </h2>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-3">
          <div data-animate className="lg:col-span-1">
            <div className="relative">
              <div
                aria-hidden
                className="absolute -left-4 -top-4 h-full w-full rounded-[2rem] bg-sky/30"
              />
              <Image
                src="/images/about-letter.jpg"
                alt="A letter being written by hand"
                width={640}
                height={800}
                className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-lg"
              />
            </div>
          </div>

          <div data-animate-stagger className="grid gap-6 lg:col-span-2 md:grid-cols-2">
            {paragraphs.map((p, i) => (
              <p
                key={i}
                className={`leading-relaxed text-ink/75 ${
                  i === 0 ? "md:col-span-2 md:text-lg" : ""
                }`}
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
