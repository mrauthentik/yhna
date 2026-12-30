export function DeepConversationsSvg() {
  return (
    <svg
      viewBox="0 0 400 260"
      fill="none"
      role="img"
      aria-label="Illustration of two overlapping dialogue bubbles connected by listening waves representing deep conversations"
      className="h-full w-full select-none transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    >
      <defs>
        <linearGradient id="dc-bg" x1="0" y1="0" x2="400" y2="260" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e3f4fc" />
          <stop offset="55%" stopColor="#fdfaf3" />
          <stop offset="100%" stopColor="#f5eedd" />
        </linearGradient>
        <radialGradient id="dc-glow" cx="50%" cy="50%" r="48%">
          <stop offset="0%" stopColor="#8ed0f2" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#fdfaf3" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft editorial backdrop */}
      <rect width="400" height="260" fill="url(#dc-bg)" />
      <circle cx="200" cy="130" r="120" fill="url(#dc-glow)" />

      {/* Concentric listening ripple rings */}
      <circle
        cx="200"
        cy="130"
        r="72"
        stroke="#4aa8dd"
        strokeOpacity="0.2"
        strokeWidth="1.4"
        className="hope-pulse-ring"
      />
      <circle
        cx="200"
        cy="130"
        r="102"
        stroke="#c2a15c"
        strokeOpacity="0.2"
        strokeWidth="1.2"
        strokeDasharray="4 6"
      />
      <circle
        cx="200"
        cy="130"
        r="130"
        stroke="#2b3a42"
        strokeOpacity="0.06"
        strokeWidth="1"
      />

      {/* Left speech bubble — Sky (sharing honestly) */}
      <g className="ways-float-a">
        <path
          d="M84 96C84 82.7452 94.7452 72 108 72H206C219.255 72 230 82.7452 230 96V138C230 151.255 219.255 162 206 162H132L104 182L108 162H108C94.7452 162 84 151.255 84 138V96Z"
          fill="#8ed0f2"
          fillOpacity="0.32"
          stroke="#4aa8dd"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Clean text lines inside left bubble */}
        <line
          x1="108"
          y1="100"
          x2="196"
          y2="100"
          stroke="#2b3a42"
          strokeOpacity="0.6"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <line
          x1="108"
          y1="117"
          x2="178"
          y2="117"
          stroke="#2b3a42"
          strokeOpacity="0.45"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Soft animated listening dots */}
        <circle cx="114" cy="136" r="3.4" fill="#4aa8dd" className="hope-mote" />
        <circle
          cx="127"
          cy="136"
          r="3.4"
          fill="#4aa8dd"
          className="hope-mote"
          style={{ animationDelay: "0.4s" }}
        />
        <circle
          cx="140"
          cy="136"
          r="3.4"
          fill="#4aa8dd"
          className="hope-mote"
          style={{ animationDelay: "0.8s" }}
        />
      </g>

      {/* Right speech bubble — Gold (empathetic listening & reflection) */}
      <g className="ways-float-b">
        <path
          d="M172 126C172 112.745 182.745 102 196 102H292C305.255 102 316 112.745 316 126V166C316 179.255 305.255 190 292 190H292L296 210L268 190H196C182.745 190 172 179.255 172 166V126Z"
          fill="#fdfaf3"
          fillOpacity="0.95"
          stroke="#c2a15c"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M172 126C172 112.745 182.745 102 196 102H292C305.255 102 316 112.745 316 126V166C316 179.255 305.255 190 292 190H292L296 210L268 190H196C182.745 190 172 179.255 172 166V126Z"
          fill="#c2a15c"
          fillOpacity="0.16"
        />
        {/* Heart + empathetic wave inside right bubble */}
        <path
          d="M214 148.5C214 148.5 198 139 198 130C198 124.8 202.2 121 207 121C210.1 121 212.7 122.7 214 125.2C215.3 122.7 217.9 121 221 121C225.8 121 230 124.8 230 130C230 139 214 148.5 214 148.5Z"
          fill="#c2a15c"
          fillOpacity="0.85"
        />
        <line
          x1="242"
          y1="130"
          x2="290"
          y2="130"
          stroke="#2b3a42"
          strokeOpacity="0.6"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <line
          x1="242"
          y1="146"
          x2="280"
          y2="146"
          stroke="#2b3a42"
          strokeOpacity="0.45"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <line
          x1="198"
          y1="166"
          x2="284"
          y2="166"
          stroke="#a5823f"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* Subtle 4-point hope stars echoing YHNA logo */}
      <g transform="translate(274 72)" className="hope-star-twinkle">
        <path
          d="M0 -8Q1.5 -1.5 8 0Q1.5 1.5 0 8Q-1.5 1.5 -8 0Q-1.5 -1.5 0 -8Z"
          fill="#c2a15c"
        />
      </g>
      <g
        transform="translate(112 204)"
        className="hope-star-twinkle"
        style={{ animationDelay: "1.4s" }}
      >
        <path
          d="M0 -5.5Q1.1 -1.1 5.5 0Q1.1 1.1 0 5.5Q-1.1 1.1 -5.5 0Q-1.1 -1.1 0 -5.5Z"
          fill="#4aa8dd"
        />
      </g>
      <circle cx="322" cy="88" r="3" fill="#8ed0f2" className="hope-mote" />
      <circle
        cx="78"
        cy="176"
        r="2.8"
        fill="#c2a15c"
        className="hope-mote"
        style={{ animationDelay: "1.2s" }}
      />
    </svg>
  );
}

const COMMUNITY_NODES = [
  { x: 200, y: 54, fill: "#8ed0f2", stroke: "#4aa8dd", r: 16 },
  { x: 280, y: 88, fill: "#e8d5ad", stroke: "#c2a15c", r: 14.5 },
  { x: 292, y: 166, fill: "#e3f4fc", stroke: "#4aa8dd", r: 15.5 },
  { x: 200, y: 206, fill: "#c2a15c", stroke: "#a5823f", r: 14.5 },
  { x: 108, y: 166, fill: "#8ed0f2", stroke: "#4aa8dd", r: 15 },
  { x: 120, y: 88, fill: "#f2e5c6", stroke: "#c2a15c", r: 15 },
];

export function CommunityEngagementSvg() {
  return (
    <svg
      viewBox="0 0 460 240"
      fill="none"
      role="img"
      aria-label="Illustration of connected people arranged around a central spark representing supportive community engagement"
      className="h-full w-full select-none transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    >
      <defs>
        <linearGradient id="ce-bg" x1="0" y1="0" x2="460" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fdfaf3" />
          <stop offset="50%" stopColor="#eef7fc" />
          <stop offset="100%" stopColor="#f5eedd" />
        </linearGradient>
        <radialGradient id="ce-center-glow" cx="50%" cy="50%" r="45%">
          <stop offset="0%" stopColor="#c2a15c" stopOpacity="0.28" />
          <stop offset="55%" stopColor="#8ed0f2" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#fdfaf3" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="460" height="240" fill="url(#ce-bg)" />

      {/* Center everything cleanly inside 460x240 */}
      <g transform="translate(30 -10)">
        <circle cx="200" cy="130" r="118" fill="url(#ce-center-glow)" />

        {/* Concentric community orbit rings */}
        <circle
          cx="200"
          cy="130"
          r="98"
          stroke="#2b3a42"
          strokeOpacity="0.08"
          strokeWidth="1.2"
          strokeDasharray="4 6"
        />
        <circle
          cx="200"
          cy="130"
          r="76"
          stroke="#4aa8dd"
          strokeOpacity="0.26"
          strokeWidth="1.5"
          className="hope-pulse-ring"
        />
        <circle
          cx="200"
          cy="130"
          r="46"
          stroke="#c2a15c"
          strokeOpacity="0.3"
          strokeWidth="1.3"
        />

        {/* Inter-community connection threads */}
        <g stroke="#2b3a42" strokeOpacity="0.14" strokeWidth="1.35">
          {COMMUNITY_NODES.map((n, i) => {
            const next = COMMUNITY_NODES[(i + 1) % COMMUNITY_NODES.length];
            return (
              <line
                key={`edge-${i}`}
                x1={n.x}
                y1={n.y}
                x2={next.x}
                y2={next.y}
              />
            );
          })}
          {COMMUNITY_NODES.map((n, i) => (
            <line
              key={`spoke-${i}`}
              x1="200"
              y1="130"
              x2={n.x}
              y2={n.y}
              stroke={i % 2 === 0 ? "#4aa8dd" : "#c2a15c"}
              strokeOpacity="0.32"
            />
          ))}
        </g>

        {/* Central shared hope hub */}
        <g>
          <circle
            cx="200"
            cy="130"
            r="26"
            fill="#fdfaf3"
            stroke="#c2a15c"
            strokeWidth="2"
          />
          <circle cx="200" cy="130" r="19" fill="#c2a15c" fillOpacity="0.2" />
          <path
            d="M200 116Q202.2 127.8 214 130Q202.2 132.2 200 144Q197.8 132.2 186 130Q197.8 127.8 200 116Z"
            fill="#c2a15c"
            className="hope-star-twinkle"
            style={{ transformOrigin: "200px 130px" }}
          />
        </g>

        {/* Person avatar nodes around the circle */}
        {COMMUNITY_NODES.map((n, i) => (
          <g
            key={i}
            className={i % 2 === 0 ? "ways-float-a" : "ways-float-b"}
          >
            <circle
              cx={n.x}
              cy={n.y}
              r={n.r}
              fill={n.fill}
              stroke="#fdfaf3"
              strokeWidth="3"
            />
            <circle
              cx={n.x}
              cy={n.y}
              r={n.r}
              stroke={n.stroke}
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
            {/* Minimalist person silhouette */}
            <circle
              cx={n.x}
              cy={n.y - n.r * 0.22}
              r={n.r * 0.27}
              fill="#2b3a42"
              fillOpacity="0.72"
            />
            <path
              d={`M ${n.x - n.r * 0.48} ${n.y + n.r * 0.48} C ${n.x - n.r * 0.42} ${n.y + n.r * 0.12}, ${n.x + n.r * 0.42} ${n.y + n.r * 0.12}, ${n.x + n.r * 0.48} ${n.y + n.r * 0.48}`}
              fill="#2b3a42"
              fillOpacity="0.72"
            />
          </g>
        ))}

        {/* Small floating connection sparkles */}
        <circle cx="158" cy="116" r="3" fill="#4aa8dd" className="hope-mote" />
        <circle
          cx="248"
          cy="144"
          r="3"
          fill="#c2a15c"
          className="hope-mote"
          style={{ animationDelay: "0.9s" }}
        />
        <circle
          cx="246"
          cy="104"
          r="2.4"
          fill="#8ed0f2"
          className="hope-mote"
          style={{ animationDelay: "1.6s" }}
        />
        <circle
          cx="154"
          cy="158"
          r="2.6"
          fill="#c2a15c"
          className="hope-mote"
          style={{ animationDelay: "0.5s" }}
        />
      </g>

      {/* Subtle flanking decorative arcs for wider bottom card balance */}
      <circle
        cx="22"
        cy="120"
        r="54"
        stroke="#8ed0f2"
        strokeOpacity="0.22"
        strokeWidth="1.2"
      />
      <circle
        cx="438"
        cy="120"
        r="54"
        stroke="#c2a15c"
        strokeOpacity="0.22"
        strokeWidth="1.2"
      />
    </svg>
  );
}
