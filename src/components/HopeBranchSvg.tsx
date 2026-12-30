"use client";

import Image from "next/image";
import { useEffect, useId, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Branch = {
  id: string;
  main: string;
  twigs: string[];
  width: number;
  color: string;
  leaves: Array<{ x: number; y: number; r: number; rot: number; tone: "sky" | "gold" | "cream" }>;
  stars?: Array<{ x: number; y: number; s: number }>;
  swayClass: string;
};

// Origin sits at (0, 260) on the left edge of the SVG — right behind the circular YHNA emblem
const BRANCHES: Branch[] = [
  {
    id: "b1",
    main: "M 0 260 C 12 200, 14 140, 28 74 C 36 42, 46 22, 54 10",
    twigs: [
      "M 16 146 C 36 128, 52 114, 68 92",
      "M 28 74 C 50 62, 68 48, 86 28",
      "M 22 104 C 10 86, 4 70, 8 46",
    ],
    width: 3.1,
    color: "#8f7443",
    leaves: [
      { x: 54, y: 10, r: 5, rot: -62, tone: "sky" },
      { x: 86, y: 28, r: 4.5, rot: -42, tone: "gold" },
      { x: 68, y: 92, r: 4, rot: -38, tone: "sky" },
      { x: 8, y: 46, r: 3.6, rot: -84, tone: "gold" },
    ],
    stars: [{ x: 96, y: 16, s: 7 }],
    swayClass: "hope-sway-1",
  },
  {
    id: "b2",
    main: "M 0 260 C 28 214, 62 162, 108 112 C 134 84, 158 64, 184 44",
    twigs: [
      "M 62 162 C 60 130, 68 106, 86 80",
      "M 108 112 C 138 106, 162 96, 192 84",
      "M 140 78 C 136 56, 142 36, 156 18",
      "M 166 56 C 186 58, 206 54, 224 44",
    ],
    width: 3.4,
    color: "#9a7c45",
    leaves: [
      { x: 184, y: 44, r: 5.2, rot: -36, tone: "gold" },
      { x: 192, y: 84, r: 4.6, rot: -18, tone: "sky" },
      { x: 156, y: 18, r: 4.2, rot: -60, tone: "sky" },
      { x: 224, y: 44, r: 4.4, rot: -20, tone: "gold" },
      { x: 86, y: 80, r: 3.8, rot: -55, tone: "gold" },
    ],
    stars: [{ x: 198, y: 24, s: 8 }],
    swayClass: "hope-sway-2",
  },
  {
    id: "b3",
    main: "M 0 260 C 48 232, 104 202, 164 176 C 204 158, 238 148, 276 138",
    twigs: [
      "M 96 206 C 110 178, 128 158, 154 140",
      "M 164 176 C 186 190, 214 198, 246 198",
      "M 218 154 C 232 132, 248 114, 268 100",
      "M 244 146 C 266 154, 286 160, 306 158",
    ],
    width: 3.6,
    color: "#80683c",
    leaves: [
      { x: 276, y: 138, r: 5.5, rot: -14, tone: "sky" },
      { x: 154, y: 140, r: 4.2, rot: -34, tone: "gold" },
      { x: 246, y: 198, r: 4.8, rot: 8, tone: "gold" },
      { x: 268, y: 100, r: 4.5, rot: -36, tone: "sky" },
      { x: 306, y: 158, r: 4.2, rot: 2, tone: "gold" },
    ],
    stars: [{ x: 294, y: 118, s: 9 }],
    swayClass: "hope-sway-3",
  },
  {
    id: "b4",
    main: "M 0 260 C 60 258, 122 256, 186 260 C 232 262, 274 256, 316 254",
    twigs: [
      "M 118 257 C 142 234, 168 220, 200 212",
      "M 152 258 C 178 282, 204 294, 236 300",
      "M 232 260 C 254 240, 274 226, 298 214",
      "M 262 258 C 282 274, 298 286, 316 292",
    ],
    width: 3.5,
    color: "#a5823f",
    leaves: [
      { x: 316, y: 254, r: 5.4, rot: 0, tone: "gold" },
      { x: 200, y: 212, r: 4.6, rot: -18, tone: "sky" },
      { x: 236, y: 300, r: 4.5, rot: 14, tone: "sky" },
      { x: 298, y: 214, r: 4.2, rot: -26, tone: "gold" },
      { x: 316, y: 292, r: 4.2, rot: 22, tone: "gold" },
    ],
    stars: [{ x: 334, y: 238, s: 7.5 }],
    swayClass: "hope-sway-2",
  },
  {
    id: "b5",
    main: "M 0 260 C 48 288, 104 318, 164 344 C 204 362, 238 374, 274 384",
    twigs: [
      "M 96 314 C 110 342, 128 362, 152 382",
      "M 164 344 C 190 330, 218 322, 250 324",
      "M 218 366 C 232 390, 248 408, 266 422",
      "M 244 374 C 266 368, 286 362, 304 364",
    ],
    width: 3.5,
    color: "#80683c",
    leaves: [
      { x: 274, y: 384, r: 5.4, rot: 16, tone: "sky" },
      { x: 152, y: 382, r: 4.2, rot: 36, tone: "gold" },
      { x: 250, y: 324, r: 4.6, rot: -8, tone: "gold" },
      { x: 266, y: 422, r: 4.4, rot: 40, tone: "sky" },
      { x: 304, y: 364, r: 4.0, rot: -4, tone: "gold" },
    ],
    stars: [{ x: 292, y: 402, s: 8.5 }],
    swayClass: "hope-sway-1",
  },
  {
    id: "b6",
    main: "M 0 260 C 28 306, 62 358, 108 408 C 134 436, 158 456, 184 476",
    twigs: [
      "M 62 358 C 60 390, 68 414, 86 440",
      "M 108 408 C 138 414, 162 424, 192 436",
      "M 140 442 C 136 464, 142 484, 156 502",
      "M 166 464 C 186 462, 206 466, 224 476",
    ],
    width: 3.3,
    color: "#9a7c45",
    leaves: [
      { x: 184, y: 476, r: 5.0, rot: 36, tone: "gold" },
      { x: 192, y: 436, r: 4.6, rot: 18, tone: "sky" },
      { x: 156, y: 502, r: 4.2, rot: 60, tone: "sky" },
      { x: 224, y: 476, r: 4.2, rot: 22, tone: "gold" },
      { x: 86, y: 440, r: 3.8, rot: 54, tone: "gold" },
    ],
    stars: [{ x: 202, y: 492, s: 7.5 }],
    swayClass: "hope-sway-3",
  },
  {
    id: "b7",
    main: "M 0 260 C 12 320, 14 380, 28 446 C 36 478, 46 498, 56 510",
    twigs: [
      "M 16 374 C 36 392, 52 406, 68 428",
      "M 28 446 C 50 458, 68 472, 86 492",
      "M 22 416 C 10 434, 4 450, 10 474",
    ],
    width: 3.0,
    color: "#8f7443",
    leaves: [
      { x: 56, y: 510, r: 4.8, rot: 62, tone: "sky" },
      { x: 86, y: 492, r: 4.4, rot: 42, tone: "gold" },
      { x: 68, y: 428, r: 4.0, rot: 38, tone: "sky" },
      { x: 10, y: 474, r: 3.6, rot: 82, tone: "gold" },
    ],
    swayClass: "hope-sway-2",
  },
];

const MOTES = [
  { x: 120, y: 150, r: 2.6, tone: "#8ed0f2", d: 0 },
  { x: 228, y: 92, r: 3.0, tone: "#c2a15c", d: 0.7 },
  { x: 280, y: 192, r: 2.4, tone: "#8ed0f2", d: 1.4 },
  { x: 190, y: 274, r: 2.8, tone: "#c2a15c", d: 2.1 },
  { x: 294, y: 318, r: 2.6, tone: "#8ed0f2", d: 0.4 },
  { x: 170, y: 392, r: 2.5, tone: "#c2a15c", d: 1.8 },
  { x: 256, y: 454, r: 2.9, tone: "#8ed0f2", d: 1.1 },
  { x: 112, y: 356, r: 2.2, tone: "#c2a15c", d: 2.6 },
];

function LeafShape({
  x,
  y,
  r,
  rot,
  tone,
}: {
  x: number;
  y: number;
  r: number;
  rot: number;
  tone: "sky" | "gold" | "cream";
}) {
  const fill =
    tone === "sky" ? "#8ed0f2" : tone === "gold" ? "#c2a15c" : "#fdfaf3";
  const stroke = tone === "sky" ? "#4aa8dd" : "#a5823f";
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path
        data-hope-bloom
        d={`M 0 0 C ${r * 0.9} ${-r * 1.15}, ${r * 2.2} ${-r * 0.6}, ${r * 2.7} 0 C ${r * 2.2} ${r * 0.6}, ${r * 0.9} ${r * 1.15}, 0 0 Z`}
        fill={fill}
        fillOpacity="0.88"
        stroke={stroke}
        strokeWidth="0.8"
        strokeOpacity="0.55"
        style={{ transformOrigin: "0px 0px" }}
      />
    </g>
  );
}

function HopeStar({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        data-hope-star
        d={`M 0 ${-s} Q ${s * 0.18} ${-s * 0.18} ${s} 0 Q ${s * 0.18} ${s * 0.18} 0 ${s} Q ${-s * 0.18} ${s * 0.18} ${-s} 0 Q ${-s * 0.18} ${-s * 0.18} 0 ${-s} Z`}
        fill="#c2a15c"
        className="hope-star-twinkle"
        style={{ transformOrigin: "0px 0px" }}
      />
    </g>
  );
}

export default function HopeBranchSvg() {
  const containerRef = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/:/g, "");
  const auraId = `hope-aura-${uid}`;
  const gradId = `hope-branch-grad-${uid}`;
  const clipId = `hope-right-clip-${uid}`;

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const mainPaths = gsap.utils.toArray<SVGPathElement>(
          "[data-hope-main]"
        );
        const twigPaths = gsap.utils.toArray<SVGPathElement>(
          "[data-hope-twig]"
        );
        const blooms = gsap.utils.toArray<SVGElement>("[data-hope-bloom]");
        const stars = gsap.utils.toArray<SVGElement>("[data-hope-star]");
        const emblem = root.querySelector<HTMLElement>("[data-hope-emblem]");
        const rings = gsap.utils.toArray<SVGElement>("[data-hope-ring]");

        [...mainPaths, ...twigPaths].forEach((p) => {
          const len = p.getTotalLength();
          p.style.strokeDasharray = `${len}`;
          p.style.strokeDashoffset = `${len}`;
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top 82%",
            once: true,
          },
        });

        if (emblem) {
          tl.from(emblem, {
            scale: 0.85,
            opacity: 0,
            duration: 0.7,
            ease: "back.out(1.4)",
            clearProps: "transform,opacity",
          });
        }

        if (rings.length) {
          tl.from(
            rings,
            {
              scale: 0.65,
              opacity: 0,
              duration: 0.9,
              stagger: 0.14,
              ease: "power2.out",
              transformOrigin: "0px 260px",
            },
            0.1
          );
        }

        if (mainPaths.length) {
          tl.to(
            mainPaths,
            {
              strokeDashoffset: 0,
              duration: 1.25,
              stagger: 0.08,
              ease: "power2.out",
            },
            0.18
          );
        }

        if (twigPaths.length) {
          tl.to(
            twigPaths,
            {
              strokeDashoffset: 0,
              duration: 0.85,
              stagger: 0.035,
              ease: "power2.out",
            },
            0.62
          );
        }

        if (blooms.length) {
          tl.from(
            blooms,
            {
              scale: 0,
              opacity: 0,
              duration: 0.55,
              stagger: 0.025,
              ease: "back.out(1.8)",
              transformOrigin: "0px 0px",
            },
            0.95
          );
        }

        if (stars.length) {
          tl.from(
            stars,
            {
              scale: 0,
              rotation: -45,
              opacity: 0,
              duration: 0.6,
              stagger: 0.09,
              ease: "back.out(1.7)",
              transformOrigin: "0px 0px",
            },
            1.15
          );
        }
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-full min-h-[380px] w-full select-none lg:min-h-[600px]"
    >
      {/* Radiating botanical "Hope in Bloom" SVG — emerges rightward from seam */}
      <svg
        viewBox="0 0 380 520"
        fill="none"
        role="img"
        aria-label="Animated branching botanical illustration symbolizing hope, emotional wellness, and growth radiating from the YHNA Therapy emblem"
        className="pointer-events-none absolute left-0 top-1/2 h-[92%] w-auto max-w-none -translate-y-1/2 overflow-visible lg:h-[88%]"
      >
        <defs>
          <radialGradient id={auraId} cx="0%" cy="50%" r="72%">
            <stop offset="0%" stopColor="#c2a15c" stopOpacity="0.22" />
            <stop offset="48%" stopColor="#8ed0f2" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#fdfaf3" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={gradId} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#7c6338" />
            <stop offset="65%" stopColor="#a5823f" />
            <stop offset="100%" stopColor="#c2a15c" />
          </linearGradient>
          <clipPath id={clipId}>
            <rect x="0" y="-40" width="440" height="600" />
          </clipPath>
        </defs>

        <g clipPath={`url(#${clipId})`}>
          {/* Soft warm glow radiating behind branches (mirrors reference blush halo) */}
          <circle cx="0" cy="260" r="240" fill={`url(#${auraId})`} />

          {/* Subtle expanding concentric pulse rings echoing the Hero motif */}
          <circle
            data-hope-ring
            cx="0"
            cy="260"
            r="128"
            stroke="#8ed0f2"
            strokeOpacity="0.32"
            strokeWidth="1.5"
            className="hope-pulse-ring"
          />
          <circle
            data-hope-ring
            cx="0"
            cy="260"
            r="192"
            stroke="#c2a15c"
            strokeOpacity="0.22"
            strokeWidth="1.25"
            strokeDasharray="4 7"
          />
          <circle
            data-hope-ring
            cx="0"
            cy="260"
            r="254"
            stroke="#2b3a42"
            strokeOpacity="0.08"
            strokeWidth="1"
          />

          {/* Branching living twigs & blossoms */}
          {BRANCHES.map((branch) => (
            <g
              key={branch.id}
              className={branch.swayClass}
              style={{ transformOrigin: "0px 260px" }}
            >
              <path
                data-hope-main
                d={branch.main}
                stroke={`url(#${gradId})`}
                strokeWidth={branch.width}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {branch.twigs.map((d, i) => (
                <path
                  key={i}
                  data-hope-twig
                  d={d}
                  stroke={branch.color}
                  strokeWidth={Math.max(1.3, branch.width * 0.56)}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.92"
                />
              ))}
              {branch.leaves.map((leaf, i) => (
                <LeafShape key={i} {...leaf} />
              ))}
              {branch.stars?.map((star, i) => (
                <HopeStar key={i} {...star} />
              ))}
            </g>
          ))}

          {/* Calm drifting hope motes */}
          {MOTES.map((m, i) => (
            <circle
              key={i}
              cx={m.x}
              cy={m.y}
              r={m.r}
              fill={m.tone}
              fillOpacity="0.72"
              className="hope-mote"
              style={{ animationDelay: `${m.d}s` }}
            />
          ))}
        </g>
      </svg>

      {/* Circular YHNA emblem straddling the left/right panel seam */}
      <div
        data-hope-emblem
        className="group absolute left-0 top-1/2 z-10 flex h-36 w-36 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#f1ece1] shadow-[0_18px_48px_-24px_rgba(43,58,66,0.2)] transition-transform duration-500 ease-out hover:scale-105 sm:h-40 sm:w-40 lg:h-[184px] lg:w-[184px]"
      >
        {/* Subtle inner hairline ring */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 rounded-full border border-ink/[0.06] transition-colors duration-300 group-hover:border-gold/40"
        />
        <Image
          src="/yhna_logo_trimmed.png"
          alt="YHNA Therapy emblem"
          width={548}
          height={383}
          className="relative h-auto w-[68%] object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>
    </div>
  );
}
