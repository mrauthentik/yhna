"use client";

import { useState } from "react";
import { FaCheck, FaEnvelope, FaPhone, FaWhatsapp } from "react-icons/fa6";
import { FaFacebookF, FaYoutube } from "react-icons/fa";
import HopeBranchSvg from "./HopeBranchSvg";

const WHATSAPP_NUMBER = "2347040209755";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    const text = [
      "Hello YHNA Therapy,",
      "",
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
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
      className="relative overflow-hidden border-t border-ink/[0.06] bg-[#faf8f3]"
    >
      <div className="grid min-h-[600px] lg:min-h-[660px] lg:grid-cols-[1.95fr_1fr]">
        {/* Left panel (~66%): warm muted canvas matching reference left side */}
        <div className="relative flex items-center bg-[#f1ece1] px-6 py-20 md:px-12 md:py-24 lg:py-28 lg:pl-[max(3rem,calc((100vw-1320px)/2+4rem))] lg:pr-28 xl:pr-36">
          {/* Subtle upper-left radial aura (echoes reference soft upper-left blush) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-20 h-[380px] w-[380px] rounded-full bg-gold/[0.14] blur-[88px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-10 top-10 h-[260px] w-[260px] rounded-full bg-sky/[0.14] blur-[80px]"
          />

          <div className="relative z-10 w-full max-w-[520px]">
            <h2
              data-animate
              className="font-serif text-[clamp(2.6rem,5vw,4rem)] font-normal leading-[1.08] tracking-[-0.025em] text-ink"
            >
              Contact Us
            </h2>

            <p
              data-animate
              className="mt-5 max-w-[490px] font-serif text-[15.5px] leading-[1.68] text-ink/80 sm:text-[16px]"
            >
              We&apos;d love to hear from you! Whether you have a{" "}
              <strong className="font-semibold text-ink">question</strong>, a
              story to share, or want to explore working together — we are ready
              to help.
            </p>

            {sent ? (
              <div
                data-animate
                className="mt-10 rounded-[12px] border border-ink/10 bg-white/75 p-7"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sky/25 text-sky-deep">
                    <FaCheck size={18} />
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-ink">
                      Opening WhatsApp…
                    </h3>
                    <p className="mt-1 text-[14px] leading-relaxed text-ink/75">
                      Your message is ready to send on WhatsApp. You can also
                      reach us at{" "}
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
                </div>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-5 text-[13px] font-medium text-ink/70 underline underline-offset-4 transition-colors hover:text-sky-deep"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                data-animate-stagger
                onSubmit={handleSubmit}
                className="mt-10 space-y-7"
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-serif text-[14.5px] font-medium text-ink"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Type name"
                    className="mt-1.5 w-full border-0 border-b border-ink/45 bg-transparent pb-2.5 pt-1 text-[13.5px] text-ink outline-none transition-colors placeholder:text-ink/45 focus:border-sky-deep"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-serif text-[14.5px] font-medium text-ink"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="Type email address"
                    className="mt-1.5 w-full border-0 border-b border-ink/45 bg-transparent pb-2.5 pt-1 text-[13.5px] text-ink outline-none transition-colors placeholder:text-ink/45 focus:border-sky-deep"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-serif text-[14.5px] font-medium text-ink"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={1}
                    placeholder="Type your message"
                    className="mt-1.5 w-full resize-none border-0 border-b border-ink/45 bg-transparent pb-2.5 pt-1 text-[13.5px] text-ink outline-none transition-colors placeholder:text-ink/45 focus:border-sky-deep"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-3 rounded-[3px] bg-sky-deep px-6 py-2.5 font-serif text-[14.5px] font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink hover:shadow-[0_10px_24px_-12px_rgba(43,58,66,0.45)]"
                  >
                    <span>Send message</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    >
                      <path d="m6 3.5 4.5 4.5L6 12.5" />
                    </svg>
                  </button>
                </div>
              </form>
            )}

            {/* Quiet direct contact details & socials */}
            <div
              data-animate
              className="mt-11 flex flex-wrap items-center justify-between gap-4 border-t border-ink/[0.1] pt-5 text-[12.5px] text-ink/65"
            >
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href="mailto:yhna.therapy@gmail.com"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-sky-deep"
                >
                  <FaEnvelope size={12} className="text-sky-deep" />
                  <span>yhna.therapy@gmail.com</span>
                </a>
                <a
                  href="tel:+2347040209755"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-sky-deep"
                >
                  <FaPhone size={11} className="text-sky-deep" />
                  <span>+234 704 020 9755</span>
                </a>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href="https://whatsapp.com/channel/0029VaCfLWK0LKZHM4TRDX3C"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp channel"
                  className="text-ink/55 transition-colors hover:text-[#25D366]"
                >
                  <FaWhatsapp size={15} />
                </a>
                <a
                  href="https://www.facebook.com/share/1crnCKB8iK/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="text-ink/55 transition-colors hover:text-[#1877F2]"
                >
                  <FaFacebookF size={13} />
                </a>
                <a
                  href="https://youtube.com/@yhna.therapy"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="text-ink/55 transition-colors hover:text-[#FF0000]"
                >
                  <FaYoutube size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right panel (~34%): lighter canvas with seam-straddling logo + animated SVG */}
        <div className="relative hidden overflow-visible bg-[#faf8f3] lg:block">
          <HopeBranchSvg />
        </div>

        {/* Mobile/Tablet compact emblem + animated SVG band */}
        <div className="relative flex h-[300px] items-center justify-center overflow-hidden border-t border-ink/[0.06] bg-[#faf8f3] pl-[26%] lg:hidden">
          <HopeBranchSvg />
        </div>
      </div>
    </section>
  );
}
