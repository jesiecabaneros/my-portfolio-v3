import { useRef } from "react";
import { gsap, useGSAP, reducedMotion } from "../../lib/motion";
import { allTools } from "../../data/profile";

/** Endless strip of the tools I work with. */
export function Marquee() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (!reducedMotion()) gsap.to(".track", { xPercent: -50, duration: 30, ease: "none", repeat: -1 });
  }, { scope: ref });
  return (
    <div ref={ref} className="mt-16 border-y border-white/10 py-5 overflow-hidden" aria-label="Tools I use">
      <div className="track flex w-max gap-10 text-2xl font-semibold text-white/30">
        {[...allTools, ...allTools].map((t, i) => <span key={i} className="whitespace-nowrap">{t} <span className="text-fuchsia-400/60">✦</span></span>)}
      </div>
    </div>
  );
}
