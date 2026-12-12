/**
 * Decorative graphics: HoloCoreVisual (hero, right side) and NeuralNetworkVisual (About section).
 * All are aria-hidden, pure SVG/CSS, and their animations stop when the
 * visitor has "reduce motion" enabled (see the prefers-reduced-motion rule in index.css).
 */

const BLUE = "var(--color-brand-blue)";
const TEAL = "var(--color-brand-teal)";
const LIME = "var(--color-brand-lime)";
const SKY = "var(--color-primary)";

/* ------------------------------------------------------------------ */
/* Neural network — layered nodes with data flowing along edges */
/* ------------------------------------------------------------------ */

export function NeuralNetworkVisual() {
  const layers = [
    { x: 70, count: 4, color: BLUE },
    { x: 190, count: 6, color: SKY },
    { x: 310, count: 6, color: TEAL },
    { x: 430, count: 3, color: LIME },
  ];
  const nodes = layers.map((l) =>
    Array.from({ length: l.count }, (_, i) => ({
      x: l.x,
      y: 250 + (i - (l.count - 1) / 2) * 62,
      color: l.color,
    })),
  );
  const edges: { x1: number; y1: number; x2: number; y2: number; k: number }[] = [];
  let k = 0;
  for (let li = 0; li < nodes.length - 1; li++)
    for (const a of nodes[li]) for (const b of nodes[li + 1]) edges.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, k: k++ });

  return (
    <svg viewBox="0 0 500 500" className="w-full h-auto" aria-hidden="true">
      <defs>
        <linearGradient id="nn-edge" x1="0" x2="1">
          <stop offset="0%" stopColor={BLUE} />
          <stop offset="50%" stopColor={TEAL} />
          <stop offset="100%" stopColor={LIME} />
        </linearGradient>
        <radialGradient id="nn-glow">
          <stop offset="0%" stopColor={TEAL} stopOpacity="0.18" />
          <stop offset="100%" stopColor={TEAL} stopOpacity="0" />
        </radialGradient>
        <filter id="nn-blur"><feGaussianBlur stdDeviation="3" /></filter>
      </defs>

      <circle cx="250" cy="250" r="240" fill="url(#nn-glow)" />
      {[90, 160, 230].map((r) => (
        <circle key={r} cx="250" cy="250" r={r} fill="none" stroke="white" strokeOpacity="0.04" />
      ))}

      {/* all connections, faint */}
      {edges.map((e) => (
        <line key={`b${e.k}`} {...e} stroke="url(#nn-edge)" strokeOpacity="0.12" strokeWidth="1" />
      ))}
      {/* active connections with flowing data */}
      {edges
        .filter((e) => e.k % 5 === 0)
        .map((e) => (
          <line
            key={`a${e.k}`}
            {...e}
            stroke="url(#nn-edge)"
            strokeWidth="1.5"
            strokeDasharray="6 14"
            className="hv-dash-flow"
            style={{ animationDelay: `${-(e.k % 7) * 0.4}s` }}
          />
        ))}

      {nodes.flat().map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r="11" fill={n.color} opacity="0.35" filter="url(#nn-blur)" className="hv-pulse" style={{ animationDelay: `${(i % 6) * 0.5}s` }} />
          <circle cx={n.x} cy={n.y} r="7" fill="var(--color-background)" stroke={n.color} strokeWidth="2" />
          <circle cx={n.x} cy={n.y} r="2.5" fill={n.color} />
        </g>
      ))}

      {["input", "hidden", "hidden", "output"].map((t, i) => (
        <text key={i} x={layers[i].x} y="478" textAnchor="middle" className="fill-muted-foreground" style={{ font: "10px var(--font-mono)", letterSpacing: "0.1em" }} opacity="0.6">
          {t.toUpperCase()}
        </text>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Holographic AI core — rotating HUD rings around the emblem */
/* ------------------------------------------------------------------ */

export function HoloCoreVisual() {
  const ticks = Array.from({ length: 72 }, (_, i) => i);
  return (
    <svg viewBox="0 0 500 500" className="w-full h-auto" aria-hidden="true">
      <defs>
        <radialGradient id="hc-core">
          <stop offset="0%" stopColor={TEAL} stopOpacity="0.45" />
          <stop offset="60%" stopColor={BLUE} stopOpacity="0.12" />
          <stop offset="100%" stopColor={BLUE} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hc-arc" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={BLUE} />
          <stop offset="100%" stopColor={LIME} />
        </linearGradient>
      </defs>

      {/* crosshair + faint grid rings */}
      <line x1="250" y1="10" x2="250" y2="490" stroke="white" strokeOpacity="0.05" />
      <line x1="10" y1="250" x2="490" y2="250" stroke="white" strokeOpacity="0.05" />
      <circle cx="250" cy="250" r="235" fill="none" stroke="white" strokeOpacity="0.05" />

      {/* outer dashed ring */}
      <g className="hv-spin-slow">
        <circle cx="250" cy="250" r="215" fill="none" stroke={SKY} strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="3 11" />
        <circle cx="250" cy="35" r="4" fill={SKY} />
      </g>

      {/* tick ring */}
      <g className="hv-spin-rev">
        {ticks.map((i) => {
          const long = i % 6 === 0;
          const a = (i / ticks.length) * Math.PI * 2;
          const r1 = 180, r2 = long ? 166 : 173;
          return (
            <line
              key={i}
              x1={250 + r1 * Math.cos(a)} y1={250 + r1 * Math.sin(a)}
              x2={250 + r2 * Math.cos(a)} y2={250 + r2 * Math.sin(a)}
              stroke={long ? TEAL : "white"} strokeOpacity={long ? 0.8 : 0.25} strokeWidth={long ? 2 : 1}
            />
          );
        })}
      </g>

      {/* segmented arcs */}
      <g className="hv-spin-fast">
        <circle cx="250" cy="250" r="145" fill="none" stroke="url(#hc-arc)" strokeWidth="4" strokeLinecap="round" strokeDasharray="120 60 40 60 200 431" />
      </g>
      <g className="hv-spin-rev">
        <circle cx="250" cy="250" r="128" fill="none" stroke={LIME} strokeOpacity="0.5" strokeWidth="1" strokeDasharray="60 20" />
      </g>

      {/* orbiting satellite */}
      <g className="hv-orbit">
        <circle cx="250" cy="250" r="108" fill="none" stroke={TEAL} strokeOpacity="0.25" />
        <circle cx="358" cy="250" r="5" fill={LIME} />
        <circle cx="358" cy="250" r="10" fill={LIME} opacity="0.25" />
      </g>

      {/* core */}
      <circle cx="250" cy="250" r="95" fill="url(#hc-core)" className="hv-pulse" />
      <image href="/emblem.webp" x="192" y="192" width="116" height="116" />

      {/* HUD readouts */}
      <g style={{ font: "10px var(--font-mono)", letterSpacing: "0.12em" }} className="fill-muted-foreground">
        <path d="M60 70 L100 70 L125 95" fill="none" stroke={SKY} strokeOpacity="0.5" />
        <text x="12" y="66">CORE // ONLINE</text>
        <path d="M440 430 L400 430 L375 405" fill="none" stroke={LIME} strokeOpacity="0.5" />
        <text x="488" y="446" textAnchor="end">SYNC // STABLE</text>
        <text x="488" y="66" textAnchor="end" className="hv-blink" fill={LIME}>● LIVE</text>
      </g>
    </svg>
  );
}
