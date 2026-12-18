import { useRef } from "react";
import { gsap, useGSAP, revealHeadings, spotlight, reducedMotion } from "../../lib/motion";
import { certs } from "../../data/profile";
import { Split } from "./Split";
import { mono, tile, groupColour } from "./styles";

export function Certs() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    spotlight(ref.current!);
    if (reducedMotion()) return;
    revealHeadings(ref.current!);
    gsap.fromTo(".cert", { y: 60, opacity: 0, rotate: 2 }, {
      y: 0, opacity: 1, rotate: 0, duration: 1, ease: "power3.out", stagger: 0.12,
      scrollTrigger: { trigger: ".cert-grid", start: "top 80%" },
    });
  }, { scope: ref });

  return (
    <section id="certs" ref={ref} className="max-w-6xl mx-auto px-6 py-28">
      <h2 className="reveal-heading text-4xl md:text-6xl font-extrabold tracking-tight overflow-hidden"><Split text="Certifications" /></h2>
      <p className="mt-4 text-white/50 max-w-xl">Courses I finished with Anthropic. Each one has a link you can check.</p>
      <div className="cert-grid mt-12 grid md:grid-cols-3 gap-5">
        {certs.map((c, i) => (
          <a key={c.url} href={c.url} target="_blank" rel="noreferrer"
            className={`cert ${tile} group flex flex-col hover:border-white/25 transition-colors`}>
            <div className={`h-11 w-11 rounded-2xl bg-gradient-to-br ${groupColour[i % groupColour.length]} grid place-items-center text-black`}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6" /><path d="M8.2 13.4 7 22l5-3 5 3-1.2-8.6" /></svg>
            </div>
            <div className="mt-5 text-xs uppercase tracking-widest text-white/40" style={mono}>{c.issuer}</div>
            <h3 className="mt-1 text-xl font-bold leading-snug">{c.title}</h3>
            <p className="mt-2 text-sm text-white/55 flex-1">{c.blurb}</p>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-white/80 group-hover:text-white">
              Verify certificate <span className="transition-transform group-hover:translate-x-1">→</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
