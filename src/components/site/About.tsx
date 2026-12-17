import { useRef } from "react";
import { gsap, useGSAP, revealHeadings, reducedMotion } from "../../lib/motion";
import { about } from "../../data/profile";
import { Split } from "./Split";

export function About() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (reducedMotion()) return;
    revealHeadings(ref.current!);
    // words light up as you read
    gsap.fromTo(".word", { opacity: 0.15 }, { opacity: 1, stagger: 0.05, ease: "none",
      scrollTrigger: { trigger: ".about-text", start: "top 75%", end: "bottom 45%", scrub: true } });
  }, { scope: ref });
  return (
    <section id="about" ref={ref} className="max-w-5xl mx-auto px-6 py-32">
      <h2 className="reveal-heading text-sm tracking-[0.3em] text-white/40 mb-8 overflow-hidden"><Split text="ABOUT" /></h2>
      <p className="about-text text-3xl md:text-5xl font-semibold leading-tight tracking-tight">
        {about.join(" ").split(" ").map((w, i) => <span key={i} className="word">{w} </span>)}
      </p>
    </section>
  );
}
