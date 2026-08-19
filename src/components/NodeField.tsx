import { useMemo } from "react";

/**
 * Decorative "neural network" overlay: nodes wired by edges, with signal packets
 * travelling along them.
 *
 * Deliberately cheap — layout is computed once, then every moving part is a CSS
 * animation on an SVG element. No requestAnimationFrame, no state, no reflow.
 * Purely decorative, so it is aria-hidden and never intercepts pointer events.
 */

type Variant = "indigo" | "sky" | "fuchsia" | "emerald";

const PALETTE: Record<Variant, { node: string; edge: string; packet: string }> = {
  indigo: { node: "#818cf8", edge: "#6366f1", packet: "#c7d2fe" },
  sky: { node: "#7dd3fc", edge: "#0ea5e9", packet: "#e0f2fe" },
  fuchsia: { node: "#f0abfc", edge: "#d946ef", packet: "#fae8ff" },
  emerald: { node: "#6ee7b7", edge: "#10b981", packet: "#d1fae5" },
};

const WIDTH = 1600;
const HEIGHT = 900;

/** Deterministic PRNG so the layout is stable across renders and reloads. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Node = { x: number; y: number; r: number; delay: number };
type Edge = { a: Node; b: Node; len: number; delay: number; dur: number };

function buildField(seed: number, count: number) {
  const rand = mulberry32(seed);
  const nodes: Node[] = Array.from({ length: count }, () => ({
    x: rand() * WIDTH,
    y: rand() * HEIGHT,
    r: 1.1 + rand() * 1.5,
    delay: rand() * 4,
  }));

  // Connect near neighbours only — a fully-connected graph reads as noise.
  const threshold = 230;
  const edges: Edge[] = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const len = Math.hypot(dx, dy);
      if (len < threshold) {
        edges.push({
          a: nodes[i],
          b: nodes[j],
          len,
          delay: rand() * 6,
          dur: 3 + rand() * 4,
        });
      }
    }
  }
  return { nodes, edges };
}

export function NodeField({
  variant = "indigo",
  seed = 1,
  count = 22,
  className = "",
}: {
  variant?: Variant;
  seed?: number;
  count?: number;
  className?: string;
}) {
  const { nodes, edges } = useMemo(() => buildField(seed, count), [seed, count]);
  const c = PALETTE[variant];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        {/* static wiring */}
        <g stroke={c.edge} strokeWidth="0.7" opacity="0.13" vectorEffect="non-scaling-stroke">
          {edges.map((e, i) => (
            <line key={`e${i}`} x1={e.a.x} y1={e.a.y} x2={e.b.x} y2={e.b.y} />
          ))}
        </g>

        {/* signal packets travelling along the wiring */}
        <g stroke={c.packet} strokeWidth="1.6" strokeLinecap="round" opacity="0.55">
          {edges.map((e, i) => (
            <line
              key={`p${i}`}
              x1={e.a.x}
              y1={e.a.y}
              x2={e.b.x}
              y2={e.b.y}
              strokeDasharray={`10 ${Math.max(e.len - 10, 1)}`}
              style={{
                animation: `packet ${e.dur}s linear ${e.delay}s infinite`,
                // travel the whole edge, whatever its length
                ["--edge-len" as string]: e.len,
              }}
            />
          ))}
        </g>

        {/* nodes */}
        <g fill={c.node}>
          {nodes.map((n, i) => (
            <g key={`n${i}`}>
              <circle
                cx={n.x}
                cy={n.y}
                r={n.r * 2.4}
                opacity="0.14"
                style={{ animation: `node-halo 4s ease-in-out ${n.delay}s infinite` }}
              />
              <circle
                cx={n.x}
                cy={n.y}
                r={n.r}
                style={{ animation: `node-pulse 4s ease-in-out ${n.delay}s infinite` }}
              />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
