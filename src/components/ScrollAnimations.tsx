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
        /* ── 1. Scroll progress thread under Navbar ── */
        const progressBar = document.querySelector<HTMLElement>(
          "[data-scroll-progress]"
        );
        if (progressBar) {
          gsap.to(progressBar, {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: document.documentElement,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.25,
            },
          });
        }

        /* ── 2. Crisp onload entrance (Navbar + Hero choreography) ── */
        const navOnload = document.querySelector<HTMLElement>("[data-nav-onload]");
        const heroItems = gsap.utils.toArray<HTMLElement>("[data-hero-item]");
        const heroRings = gsap.utils.toArray<HTMLElement>("[data-hero-ring]");
        const heroPortrait = document.querySelector<HTMLElement>(
          "[data-hero-portrait]"
        );
        const heroPills = gsap.utils.toArray<HTMLElement>("[data-hero-pill]");
        const heroDraws = gsap.utils.toArray<Element>("[data-hero-draw]");

        const introTl = gsap.timeline({
          defaults: { ease: "power3.out" },
        });

        if (navOnload) {
          introTl.from(navOnload, {
            y: -14,
            opacity: 0,
            duration: 0.6,
            clearProps: "transform,opacity",
          });
        }

        if (heroItems.length) {
          introTl.from(
            heroItems,
            {
              y: 26,
              opacity: 0,
              duration: 0.72,
              stagger: 0.075,
              clearProps: "transform,opacity",
            },
            navOnload ? "-=0.38" : 0
          );
        }

        if (heroPills.length) {
          introTl.from(
            heroPills,
            {
              scale: 0.9,
              opacity: 0,
              duration: 0.55,
              stagger: 0.11,
              ease: "back.out(1.45)",
              clearProps: "transform,opacity",
            },
            "-=0.42"
          );
        }

        heroDraws.forEach((svg) => {
          const paths = prepDrawPaths(svg);
          introTl.to(
            paths,
            {
              strokeDashoffset: 0,
              duration: 0.85,
              stagger: 0.13,
              ease: "power2.out",
            },
            "-=0.5"
          );
        });

        if (heroRings.length) {
          introTl.from(
            heroRings,
            {
              scale: 0.86,
              opacity: 0,
              duration: 0.9,
              stagger: 0.1,
              ease: "power2.out",
              clearProps: "transform,opacity",
            },
            0.12
          );
        }

        if (heroPortrait) {
          introTl.from(
            heroPortrait,
            {
              scale: 0.91,
              opacity: 0,
              duration: 0.9,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.24
          );
        }

        /* ── 3. Symmetric scrubbed parallax depth on Hero rings ── */
        const heroDepthLayers =
          gsap.utils.toArray<HTMLElement>("[data-hero-depth]");
        heroDepthLayers.forEach((layer) => {
          const depth = Number(layer.dataset.heroDepth ?? 0);
          if (!depth) return;
          gsap.to(layer, {
            y: depth,
            ease: "none",
            scrollTrigger: {
              trigger: "#top",
              start: "top top",
              end: "bottom top",
              scrub: 0.8,
            },
          });
        });

        /* ── 4. Generic symmetric background parallax ([data-parallax]) ── */
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amount = Number(el.dataset.parallax ?? -30);
          const trigger = el.closest("section") ?? el;
          gsap.fromTo(
            el,
            { y: -amount * 0.5 },
            {
              y: amount * 0.5,
              ease: "none",
              scrollTrigger: {
                trigger,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.9,
              },
            }
          );
        });

        /* ── 5. Section heading / block reveals ── */
        gsap.utils.toArray<HTMLElement>("[data-animate]").forEach((el) => {
          gsap.from(el, {
            y: 26,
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

        /* ── 6. Masked headline line-by-line text reveals ── */
        gsap.utils.toArray<HTMLElement>("[data-text-reveal]").forEach((el) => {
          const lines = Array.from(el.children) as HTMLElement[];
          gsap.from(lines, {
            y: 24,
            opacity: 0,
            clipPath: "inset(0 0 18% 0)",
            duration: 0.74,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity,clipPath",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        });

        /* ── 7. Highlight pill bloom on scroll ── */
        gsap.utils.toArray<HTMLElement>("[data-pill]").forEach((el) => {
          gsap.from(el, {
            scale: 0.9,
            opacity: 0,
            duration: 0.55,
            ease: "back.out(1.45)",
            delay: 0.14,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          });
        });

        /* ── 8. Hand-drawn brush underline SVG stroke animation ── */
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

        /* ── 9. Staggered card / paragraph grids ── */
        gsap.utils
          .toArray<HTMLElement>("[data-animate-stagger]")
          .forEach((el) => {
            gsap.from(Array.from(el.children), {
              y: 28,
              opacity: 0,
              scale: 0.98,
              duration: 0.76,
              stagger: 0.09,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: el,
                start: "top 87%",
                once: true,
              },
            });
          });

        /* ── 10. Editorial image frame reveal + gentle zoom-settle ── */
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
              duration: 0.82,
              ease: "power3.out",
              clearProps: "transform,opacity",
            });

            if (img) {
              tl.from(
                img,
                {
                  scale: 1.07,
                  duration: 1.05,
                  ease: "power2.out",
                  clearProps: "transform",
                },
                0
              );
            }
          });

        /* ── 11. Founder concentric rings reveal + symmetric depth parallax ── */
        gsap.utils.toArray<HTMLElement>("[data-rings]").forEach((wrap) => {
          const rings = wrap.querySelectorAll<HTMLElement>("[data-ring]");
          if (rings.length) {
            gsap.from(rings, {
              scale: 0.86,
              opacity: 0,
              duration: 0.88,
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

          wrap
            .querySelectorAll<HTMLElement>("[data-ring-depth]")
            .forEach((layer) => {
              const depth = Number(layer.dataset.ringDepth ?? 0);
              if (!depth) return;
              gsap.fromTo(
                layer,
                { y: -depth * 0.55 },
                {
                  y: depth * 0.55,
                  ease: "none",
                  scrollTrigger: {
                    trigger: wrap,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.85,
                  },
                }
              );
            });
        });

        ScrollTrigger.refresh();
      });

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return null;
}
