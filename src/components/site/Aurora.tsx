import { useRef } from "react";
import { gsap, useGSAP, reducedMotion } from "../../lib/motion";

/** Slow-drifting coloured light fixed behind the whole page. */
export function Aurora() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (reducedMotion()) return;
    gsap.utils.toArray<HTMLElement>(".blob").forEach((b, i) => {
      gsap.to(b, { x: "random(-160,160)", y: "random(-100,100)", scale: "random(0.8,1.3)", duration: 8 + i * 2,
        repeat: -1, yoyo: true, ease: "sine.inOut", repeatRefresh: true });
    });
  }, { scope: ref });
  return (
    <div ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <div className="blob absolute left-[10%] top-[15%] h-[28rem] w-[28rem] rounded-full bg-indigo-600/30 blur-[130px]" />
      <div className="blob absolute right-[5%] top-[35%] h-[24rem] w-[24rem] rounded-full bg-fuchsia-600/20 blur-[130px]" />
      <div className="blob absolute left-[40%] bottom-0 h-[22rem] w-[22rem] rounded-full bg-cyan-500/15 blur-[130px]" />
    </div>
  );
}
