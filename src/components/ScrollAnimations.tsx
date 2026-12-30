"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function prepDrawPaths(svg: Element) {
  const paths = svg.querySelectorAll<SVGPathElement>("path");
  paths.forEach((p) => {
    const len = p.getTotalLength();
    p.style.strokeDasharray = `${len}`;
    p.style.strokeDashoffset = `${len}`;
  });
  return paths;
}

export default function ScrollAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        /* ── Hero entrance timeline (snappy, immediate on load) ── */
        const heroItems = gsap.utils.toArray<HTMLElement>("[data-hero-item]");
        const heroRings = gsap.utils.toArray<HTMLElement>("[data-hero-ring]");
        const heroPortrait = document.querySelector<HTMLElement>(
          "[data-hero-portrait]"
        );
        const heroPills = gsap.utils.toArray<HTMLElement>("[data-hero-pill]");
        const heroDraws = gsap.utils.toArray<Element>("[data-hero-draw]");

        if (heroItems.length || heroRings.length || heroPortrait) {
          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
          });

          if (heroItems.length) {
            tl.from(heroItems, {
              y: 24,
              opacity: 0,
              duration: 0.72,
              stagger: 0.08,
              clearProps: "transform,opacity",
            });
          }

          if (heroPills.length) {
            tl.from(
              heroPills,
              {
                scale: 0.9,
                opacity: 0,
                duration: 0.55,
                stagger: 0.12,
                ease: "back.out(1.4)",
                clearProps: "transform,opacity",
              },
              "-=0.45"
            );
          }

          heroDraws.forEach((svg) => {
            const paths = prepDrawPaths(svg);
            tl.to(
              paths,
              {
                strokeDashoffset: 0,
                duration: 0.8,
                stagger: 0.14,
                ease: "power2.out",
              },
              "-=0.5"
            );
          });

          if (heroRings.length) {
            tl.from(
              heroRings,
              {
                scale: 0.88,
                opacity: 0,
                duration: 0.85,
                stagger: 0.1,
                ease: "power2.out",
                clearProps: "transform,opacity",
              },
              0.1
            );
          }

          if (heroPortrait) {
            tl.from(
              heroPortrait,
              {
                scale: 0.92,
                opacity: 0,
                duration: 0.85,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
              0.2
            );
          }

          /* Gentle scroll-linked drift on Hero concentric ring container */
          const heroRingsWrap = document.querySelector<HTMLElement>(
            "[data-hero-rings-wrap]"
          );
          if (heroRingsWrap) {
            gsap.to(heroRingsWrap, {
              y: -26,
              ease: "none",
              scrollTrigger: {
                trigger: "#top",
                start: "top top",
                end: "bottom top",
                scrub: 0.6,
              },
            });
          }
        }

        /* ── Section heading / block reveals ── */
        gsap.utils.toArray<HTMLElement>("[data-animate]").forEach((el) => {
          gsap.from(el, {
            y: 28,
            opacity: 0,
            duration: 0.78,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        });

        /* ── Headline line-by-line staggered text reveals ── */
        gsap.utils.toArray<HTMLElement>("[data-text-reveal]").forEach((el) => {
          const lines = Array.from(el.children) as HTMLElement[];
          gsap.from(lines, {
            y: 22,
            opacity: 0,
            duration: 0.7,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        });

        /* ── Highlight pill reveals on scroll ── */
        gsap.utils.toArray<HTMLElement>("[data-pill]").forEach((el) => {
          gsap.from(el, {
            scale: 0.9,
            opacity: 0,
            duration: 0.55,
            ease: "back.out(1.4)",
            delay: 0.14,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          });
        });

        /* ── Hand-drawn brush underline SVG stroke animation on scroll ── */
        gsap.utils.toArray<Element>("[data-draw]").forEach((svg) => {
          const paths = prepDrawPaths(svg);
          gsap.to(paths, {
            strokeDashoffset: 0,
            duration: 0.85,
            stagger: 0.14,
            ease: "power2.out",
            delay: 0.22,
            scrollTrigger: {
              trigger: svg,
              start: "top 90%",
              once: true,
            },
          });
        });

        /* ── Staggered card / paragraph grids ── */
        gsap.utils
          .toArray<HTMLElement>("[data-animate-stagger]")
          .forEach((el) => {
            gsap.from(Array.from(el.children), {
              y: 28,
              opacity: 0,
              duration: 0.75,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: el,
                start: "top 87%",
                once: true,
              },
            });
          });

        /* ── Editorial image frame reveals ── */
        gsap.utils
          .toArray<HTMLElement>("[data-image-reveal]")
          .forEach((el) => {
            const img = el.querySelector("img");
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: el,
                start: "top 86%",
                once: true,
              },
            });

            tl.from(el, {
              y: 26,
              opacity: 0,
              duration: 0.8,
              ease: "power3.out",
              clearProps: "transform,opacity",
            });

            if (img) {
              tl.from(
                img,
                {
                  scale: 1.08,
                  duration: 1.05,
                  ease: "power2.out",
                  clearProps: "transform",
                },
                0
              );
            }
          });

        /* ── Concentric rings scroll entrance & subtle parallax (e.g. Founder) ── */
        gsap.utils.toArray<HTMLElement>("[data-rings]").forEach((wrap) => {
          const rings = wrap.querySelectorAll<HTMLElement>("[data-ring]");
          if (rings.length) {
            gsap.from(rings, {
              scale: 0.86,
              opacity: 0,
              duration: 0.85,
              stagger: 0.1,
              ease: "power2.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: wrap,
                start: "top 86%",
                once: true,
              },
            });
          }

          gsap.to(wrap, {
            y: -20,
            ease: "none",
            scrollTrigger: {
              trigger: wrap,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          });
        });
      });

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return null;
}
