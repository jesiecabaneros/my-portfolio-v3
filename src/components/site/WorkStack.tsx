import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, revealHeadings, reducedMotion } from "../../lib/motion";
import { work, groups } from "../../data/work";
import { Split } from "./Split";
import { groupColour, mono } from "./styles";

/** All work, one sticky card per group; each card sinks back as the next slides over it. */
export function WorkStack() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (reducedMotion()) return;
    revealHeadings(ref.current!);
    const cards = gsap.utils.toArray<HTMLElement>(".stack-card");
    cards.forEach((c, i) => {
      if (i < cards.length - 1) {
        gsap.to(c, { scale: 0.9, opacity: 0.35, filter: "blur(2px)", ease: "none",
          scrollTrigger: { trigger: cards[i + 1], start: "top 70%", end: "top 15%", scrub: true } });
      }
      gsap.fromTo(c.querySelectorAll(".stack-item"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.04, duration: 0.6, ease: "power3.out",
        scrollTrigger: { trigger: c, start: "top 70%" } });
    });
  }, { scope: ref });

  return (
    <section ref={ref} className="max-w-6xl mx-auto px-4 py-28">
      <h2 className="reveal-heading text-4xl md:text-6xl font-extrabold tracking-tight overflow-hidden mb-10"><Split text="Everything I've built" /></h2>
      {groups.map((g, gi) => {
        const items = work.filter((w) => w.group === g);
        return (
          <div key={g} className="stack-card sticky top-20 mb-10 rounded-[2rem] border border-white/10 bg-[#0d0e16] p-6 md:p-10 shadow-[0_-20px_60px_rgba(0,0,0,0.7)] origin-top">
            <div className="flex items-center justify-between mb-8">
              <h3 className={`text-3xl md:text-5xl font-extrabold bg-gradient-to-r ${groupColour[gi]} bg-clip-text text-transparent`}>{g}</h3>
              <span className="text-white/40" style={mono}>{String(items.length).padStart(2, "0")}</span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[62vh] overflow-y-auto pr-1">
              {items.map((w) => (
                <div key={w.title} className="stack-item rounded-2xl bg-white/[0.04] border border-white/5 p-4 hover:bg-white/[0.08] hover:-translate-y-1 transition">
                  <h4 className="font-semibold">{w.title}</h4>
                  <p className="mt-1.5 text-sm text-white/55">{w.blurb}</p>
                  {w.link && <a href={w.link} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm text-fuchsia-300">Open <ArrowUpRight className="h-3.5 w-3.5" /></a>}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
