"use client";

import Image from "next/image";
import { useState } from "react";
import { FaCheck, FaEnvelope, FaPhone, FaWhatsapp } from "react-icons/fa6";
import { FaFacebookF, FaYoutube } from "react-icons/fa";

const enquiryTypes = [
  { id: "general", label: "General enquiry" },
  { id: "partnership", label: "Partnership & collaboration" },
  { id: "session", label: "Session enquiry" },
];

const WHATSAPP_NUMBER = "2347040209755";

export default function Contact() {
  const [type, setType] = useState("general");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const enquiryLabel =
      enquiryTypes.find((t) => t.id === type)?.label ?? "General enquiry";

    const text = [
      "Hello YHNA Therapy,",
      "",
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Enquiry type: ${enquiryLabel}`,
      `Subject: ${data.get("subject")}`,
      "",
      String(data.get("message") ?? ""),
    ].join("\n");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSent(true);
  }

  return (
    <section
      id="contact"
      className="clip-slant-l bg-white pb-24 pt-28 md:pb-32 md:pt-36"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Left: intro + details */}
          <div className="lg:col-span-2">
            <p
              data-animate
              className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep"
            >
              Contact us
            </p>
            <h2
              data-animate
              className="mt-4 font-serif text-3xl font-medium tracking-tight text-ink md:text-4xl"
            >
              Begin a <span className="text-sky-deep">conversation</span>
            </h2>
            <p
              data-animate
              className="mt-5 leading-relaxed text-ink/70"
            >
              Whether you have a question, a story to share, or you&apos;d like
              to explore working together — we&apos;d love to hear from you.
            </p>

            <ul data-animate className="mt-8 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <FaEnvelope className="mt-0.5 text-sky-deep" />
                <span>
                  <span className="font-semibold text-ink">Email</span>
                  <br />
                  <a
                    href="mailto:yhna.therapy@gmail.com"
                    className="text-sky-deep hover:underline"
                  >
                    yhna.therapy@gmail.com
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <FaPhone className="mt-0.5 text-sky-deep" />
                <span>
                  <span className="font-semibold text-ink">
                    Phone / WhatsApp
                  </span>
                  <br />
                  <a
                    href="tel:+2347040209755"
                    className="text-sky-deep hover:underline"
                  >
                    +234 704 020 9755
                  </a>
                </span>
              </li>
            </ul>

            <div data-animate className="mt-8">
              <p className="text-sm font-semibold text-ink">Follow us</p>
              <div className="mt-3 flex gap-3">
                <a
                  href="https://whatsapp.com/channel/0029VaCfLWK0LKZHM4TRDX3C"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp channel"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-pale text-ink transition-colors hover:bg-[#25D366] hover:text-white"
                >
                  <FaWhatsapp size={18} />
                </a>
                <a
                  href="https://www.facebook.com/share/1crnCKB8iK/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-pale text-ink transition-colors hover:bg-[#1877F2] hover:text-white"
                >
                  <FaFacebookF size={16} />
                </a>
                <a
                  href="https://youtube.com/@yhna.therapy"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-pale text-ink transition-colors hover:bg-[#FF0000] hover:text-white"
                >
                  <FaYoutube size={18} />
                </a>
              </div>
            </div>

            <div data-animate className="relative mt-10">
              <div
                aria-hidden
                className="absolute -bottom-3 -right-3 h-full w-full rounded-[1.5rem] bg-gold/30"
              />
              <Image
                src="/images/contact-tea.jpg"
                alt="A warm cup of tea — a moment of calm"
                width={640}
                height={360}
                className="relative h-48 w-full rounded-[1.5rem] object-cover"
              />
            </div>
          </div>

          {/* Right: form */}
          <div
            data-animate
            className="rounded-3xl border border-ink/10 bg-cream p-8 lg:col-span-3"
          >
            {sent ? (
              <div className="flex h-full min-h-80 flex-col items-center justify-center text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sky-pale text-sky-deep">
                  <FaCheck size={22} />
                </span>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-ink">
                  Opening WhatsApp…
                </h3>
                <p className="mt-2 max-w-sm text-sm text-ink/70">
                  Your message has been prepared — continue the conversation on
                  WhatsApp. You can also reach us at{" "}
                  <a
                    href="https://wa.me/2347040209755"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-sky-deep hover:underline"
                  >
                    +234 704 020 9755
                  </a>
                  .
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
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

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink sm:w-auto"
                >
                  <FaWhatsapp size={16} />
                  Send via WhatsApp
                </button>
                <p className="text-xs text-ink/50">
                  Submitting opens WhatsApp with your message pre-filled, so
                  you can send it directly to us.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
