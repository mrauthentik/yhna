import Image from "next/image";

export default function Founder() {
  return (
    <section
      id="founder"
      className="clip-slant-r pb-24 pt-28 md:pb-32 md:pt-36"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div data-animate className="flex justify-center">
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-4 rounded-full bg-sky/30"
              />
              <Image
                src="/Juliana.jpeg"
                alt="Afoneh Juliana, Founder & Creative Director of YHNA Therapy"
                width={340}
                height={340}
                className="relative h-72 w-72 rounded-full border-4 border-white object-cover shadow-xl md:h-96 md:w-96"
              />
            </div>
          </div>
          <div data-animate>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep">
              Meet the founder
            </p>
            <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-ink md:text-4xl">
              Afoneh Juliana
            </h2>
            <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-sky-deep">
              Founder & Creative Director
            </p>
            <div className="mt-6 space-y-4 leading-relaxed text-ink/75">
              <p>
                Afoneh Juliana is an educator, writer, Emotional Wellness
                Strategist, and creative enthusiast passionate about emotional
                wellness, personal development and the power of creative
                expression.
              </p>
              <p>
                Through her work in writing, music and meaningful conversations,
                she explores human experiences and promotes perspectives that
                encourage self-awareness, personal growth and emotional
                well-being.
              </p>
              <p>
                She leads YHNA Therapy with a vision to foster emotional
                wellness through creative expression — making meaningful
                conversations and resources accessible to individuals seeking
                growth, clarity and a deeper understanding of themselves.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
