"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ScrollAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-animate]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 72, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          }
        );
      });

      gsap.utils
        .toArray<HTMLElement>("[data-animate-stagger]")
        .forEach((el) => {
          gsap.fromTo(
            el.children,
            { opacity: 0, y: 56, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 1,
              stagger: 0.15,
              ease: "expo.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            }
          );
        });
    });

    return () => ctx.revert();
  }, []);

  return null;
}
