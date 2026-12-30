"use client";

import { useState } from "react";

const enquiryTypes = [
  { id: "general", label: "General enquiry" },
  { id: "partnership", label: "Partnership & collaboration" },
  { id: "session", label: "Session enquiry" },
];

export default function Contact() {
  const [type, setType] = useState("general");
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Left: intro + details */}
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep">
              Contact us
            </p>
            <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-ink md:text-4xl">
              Begin a <span className="text-sky-deep">conversation</span>
            </h2>
            <p className="mt-5 leading-relaxed text-ink/70">
              Whether you have a question, a story to share, or you&apos;d like
              to explore working together — we&apos;d love to hear from you.
            </p>

            <ul className="mt-8 space-y-4 text-sm">
              <li>
                <span className="font-semibold text-ink">Email</span>
                <br />
                <a
                  href="mailto:yhna.therapy@gmail.com"
                  className="text-sky-deep hover:underline"
                >
                  yhna.therapy@gmail.com
                </a>
              </li>
              <li>
                <span className="font-semibold text-ink">Phone / WhatsApp</span>
                <br />
                <a
                  href="tel:+2347040209755"
                  className="text-sky-deep hover:underline"
                >
                  +234 704 020 9755
                </a>
              </li>
            </ul>

            <div className="mt-8">
              <p className="text-sm font-semibold text-ink">Follow us</p>
              <div className="mt-3 flex gap-3">
                <a
                  href="https://whatsapp.com/channel/0029VaCfLWK0LKZHM4TRDX3C"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-sky-pale px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-sky"
                >
                  WhatsApp
                </a>
                <a
                  href="https://www.facebook.com/share/1crnCKB8iK/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-sky-pale px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-sky"
                >
                  Facebook
                </a>
                <a
                  href="https://youtube.com/@yhna.therapy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-sky-pale px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-sky"
                >
                  YouTube
                </a>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="rounded-3xl border border-ink/10 bg-cream p-8 lg:col-span-3">
            {sent ? (
              <div className="flex h-full min-h-80 flex-col items-center justify-center text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sky-pale text-2xl text-sky-deep">
                  ✓
                </span>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-ink">
                  Message received
                </h3>
                <p className="mt-2 max-w-sm text-sm text-ink/70">
                  Thank you for reaching out. We&apos;ll get back to you as soon
                  as we can.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-6"
              >
                <div>
                  <p className="mb-3 text-sm font-semibold text-ink">
                    I&apos;m reaching out about…
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {enquiryTypes.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setType(t.id)}
                        className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                          type === t.id
                            ? "bg-sky-deep text-white"
                            : "bg-white text-ink/70 ring-1 ring-ink/10 hover:ring-gold"
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-sm font-medium text-ink"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className="w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-sky-deep"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-sm font-medium text-ink"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-sky-deep"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    className="w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-sky-deep"
                    placeholder="What is this about?"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full resize-none rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-sky-deep"
                    placeholder="Tell us what's on your mind…"
                  />
                </div>

                <input type="hidden" name="enquiryType" value={type} />

                <button
                  type="submit"
                  className="w-full rounded-full bg-ink px-8 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-sky-deep sm:w-auto"
                >
                  Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
