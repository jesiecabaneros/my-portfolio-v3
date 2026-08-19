// PROTOTYPE — Variant A: "Neural Split"
// Asymmetric two-column. Copy left, photo right inside an orbiting neural ring.
// Primary affordance: the two CTAs. Structure: split, portrait framed as a "node".
import { useEffect, useState } from "react";
import { ProfilePhoto } from "./ProfilePhoto";

export const NAME_A = "Neural Split";

const ROLES = [
  "AI Engineer",
  "LLM Application Developer",
  "RAG & Agent Systems",
  "Frontend @ the AI layer",
];

function Typer() {
  const [i, setI] = useState(0);
  const [len, setLen] = useState(0);
  const [back, setBack] = useState(false);

  useEffect(() => {
    const word = ROLES[i];
    if (!back && len === word.length) {
      const t = setTimeout(() => setBack(true), 1600);
      return () => clearTimeout(t);
    }
    if (back && len === 0) {
      setBack(false);
      setI((p) => (p + 1) % ROLES.length);
      return;
    }
    const t = setTimeout(() => setLen((p) => p + (back ? -1 : 1)), back ? 30 : 70);
    return () => clearTimeout(t);
  }, [len, back, i]);

  return (
    <span className="bg-gradient-to-r from-indigo-400 via-sky-300 to-fuchsia-400 bg-clip-text text-transparent">
      {ROLES[i].slice(0, len)}
      <span className="ml-0.5 inline-block w-[3px] translate-y-[2px] self-center bg-sky-300 [animation:pt-caret_1s_step-end_infinite]">
        &nbsp;
      </span>
    </span>
  );
}

export function HeroVariantA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#07080f] px-6 py-24 text-white md:py-32">
      <div className="pt-grid-bg absolute inset-0 opacity-60" />
      <div className="absolute -left-40 top-0 h-[36rem] w-[36rem] rounded-full bg-indigo-600/20 blur-[120px]" />
      <div className="absolute -right-40 bottom-0 h-[32rem] w-[32rem] rounded-full bg-fuchsia-600/20 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-[1.15fr_.85fr]">
        {/* ── copy ── */}
        <div className="pt-rise">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs tracking-wide text-white/70 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 [animation:pt-pulse-ring_2s_ease-out_infinite]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for AI engineering work
          </span>

          <h1 className="mt-6 text-5xl leading-[1.05] font-semibold tracking-tight md:text-7xl">
            Jesie
            <br />
            Cabaneros
          </h1>

          <p className="mt-5 text-2xl font-medium md:text-3xl">
            <Typer />
          </p>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/60">
            Eight years building production frontends — now pointed at the AI layer.
            I ship LLM-backed products: retrieval pipelines, tool-calling agents, and
            the interfaces that make them feel effortless.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-indigo-500 to-sky-500 px-6 py-3 font-medium shadow-lg shadow-indigo-500/25 transition hover:scale-[1.03]"
            >
              <span className="relative z-10">Let's build something</span>
            </a>
            <a
              href="#work"
              className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-medium backdrop-blur transition hover:border-white/40 hover:bg-white/10"
            >
              See the work
            </a>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-white/10 pt-6">
            {[
              ["8+", "yrs shipping"],
              ["20+", "products live"],
              ["AI", "focused since '25"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="bg-gradient-to-r from-white to-white/40 bg-clip-text text-2xl font-semibold text-transparent">
                  {n}
                </dt>
                <dd className="mt-1 text-xs tracking-wide text-white/40">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ── portrait as a neural node ── */}
        <div className="relative mx-auto aspect-square w-full max-w-sm [animation:pt-float_7s_ease-in-out_infinite]">
          <div className="absolute inset-0 rounded-full border border-dashed border-white/15 [animation:pt-orbit_26s_linear_infinite]">
            {[0, 72, 144, 216, 288].map((deg) => (
              <span
                key={deg}
                className="absolute left-1/2 top-1/2 h-2.5 w-2.5 rounded-full bg-sky-300 shadow-[0_0_14px_4px_rgba(125,211,252,.6)]"
                style={{ transform: `rotate(${deg}deg) translateY(-50%) translateX(11rem)` }}
              />
            ))}
          </div>
          <div className="absolute inset-6 rounded-full border border-white/10 [animation:pt-orbit-rev_18s_linear_infinite]">
            {[40, 160, 280].map((deg) => (
              <span
                key={deg}
                className="absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-fuchsia-300 shadow-[0_0_10px_3px_rgba(240,171,252,.6)]"
                style={{ transform: `rotate(${deg}deg) translateY(-50%) translateX(8.5rem)` }}
              />
            ))}
          </div>

          <div className="absolute inset-12 rounded-full bg-gradient-to-br from-indigo-500 via-sky-400 to-fuchsia-500 p-[2px] shadow-2xl shadow-indigo-900/50">
            <ProfilePhoto className="h-full w-full rounded-full bg-[#0b0d18]" />
          </div>
        </div>
      </div>
    </section>
  );
}
