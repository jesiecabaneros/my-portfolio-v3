import { useRef } from "react";
import { gsap, useGSAP, revealHeadings, spotlight, reducedMotion } from "../../lib/motion";
import { experience, stack } from "../../data/profile";
import { Split } from "./Split";
import { mono, tile } from "./styles";

export function Experience() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    spotlight(ref.current!);
    if (reducedMotion()) return;
    revealHeadings(ref.current!);
    gsap.from(".progress-line", { scaleY: 0, transformOrigin: "top", ease: "none",
      scrollTrigger: { trigger: ".timeline", start: "top 70%", end: "bottom 60%", scrub: true } });
    gsap.utils.toArray<HTMLElement>(".job").forEach((j) => {
      gsap.fromTo(j, { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: j, start: "top 80%" } });
    });
  }, { scope: ref });

  return (
    <section id="experience" ref={ref} className="max-w-6xl mx-auto px-6 py-28 grid lg:grid-cols-[2fr_1fr] gap-12">
      <div>
        <h2 className="reveal-heading text-4xl md:text-6xl font-extrabold tracking-tight overflow-hidden mb-16"><Split text="Experience" /></h2>
        <div className="timeline relative pl-10">
          <div className="absolute left-3 top-0 bottom-0 w-px bg-white/10" />
          <div className="progress-line absolute left-3 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-400 via-fuchsia-400 to-cyan-400" />
          {experience.map((j) => (
            <div key={j.company + j.when} className="job relative mb-14">
              <span className="absolute -left-[33px] top-2 h-3 w-3 rounded-full bg-fuchsia-400 ring-4 ring-fuchsia-400/20" />
              <div className="text-sm text-white/40" style={mono}>{j.when}</div>
              <h3 className="mt-1 text-2xl font-bold">{j.role} <span className="text-white/40 font-normal">· {j.company}</span></h3>
              <ul className="mt-3 space-y-1.5 text-white/60">{j.points.map((p) => <li key={p}>— {p}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
      <aside className={`${tile} self-start lg:sticky lg:top-24`}>
        <h3 className="text-xl font-bold mb-5">Toolkit</h3>
        {stack.map((s) => (
          <div key={s.group} className="mb-4">
            <div className="text-xs uppercase tracking-widest text-white/40 mb-1.5" style={mono}>{s.group}</div>
            <div className="text-sm text-white/75">{s.tools.join(" · ")}</div>
          </div>
        ))}
      </aside>
    </section>
  );
}
