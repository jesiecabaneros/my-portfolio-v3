import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, revealHeadings, reducedMotion } from "../../lib/motion";
import { work } from "../../data/work";
import { Split } from "./Split";

/** Featured work, pinned and scrolled sideways on desktop; a swipeable row on touch screens. */
export function WorkReel() {
  const ref = useRef<HTMLElement>(null);
  const reel = work.filter((w) => w.featured);

  useGSAP(() => {
    if (reducedMotion()) return;
    revealHeadings(ref.current!);
    gsap.matchMedia().add("(min-width: 768px)", () => {
      const track = ref.current!.querySelector<HTMLElement>(".reel-track")!;
      gsap.to(track, { x: () => -(track.scrollWidth - window.innerWidth + 64), ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: () => "+=" + track.scrollWidth, pin: true, scrub: 1, invalidateOnRefresh: true } });
    });
  }, { scope: ref });

  return (
    <section id="work" ref={ref} className="md:h-screen flex flex-col justify-center overflow-hidden py-20 md:py-0">
      <div className="px-6 md:px-8 mb-10 flex items-end justify-between">
        <h2 className="reveal-heading text-5xl md:text-7xl font-extrabold tracking-tight overflow-hidden"><Split text="Selected work" /></h2>
        <span className="text-white/40 text-sm">scroll →</span>
      </div>
      <div className="reel-track flex gap-6 px-6 md:px-8 md:w-max overflow-x-auto md:overflow-visible snap-x pb-4">
        {reel.map((w, i) => (
          <article key={w.title} className="group snap-start relative w-[82vw] md:w-[30rem] h-[22rem] shrink-0 rounded-[2rem] border border-white/10 p-8 flex flex-col justify-between overflow-hidden bg-gradient-to-br from-white/[0.07] to-white/[0.01] backdrop-blur">
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-fuchsia-500/20 blur-3xl group-hover:bg-indigo-500/40 transition duration-700" />
            <div className="relative text-sm text-white/50">{String(i + 1).padStart(2, "0")} / {w.group}</div>
            <div className="relative">
              <h3 className="text-4xl font-bold tracking-tight">{w.title}</h3>
              <p className="mt-3 text-white/60">{w.blurb}</p>
              <div className="mt-5 flex flex-wrap gap-2">{w.tags.map((t) => <span key={t} className="text-xs rounded-full bg-white/10 px-3 py-1">{t}</span>)}</div>
            </div>
            {w.link && (
              <a href={w.link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${w.title}`} className="absolute right-6 bottom-6 grid h-12 w-12 place-items-center rounded-full bg-white text-black group-hover:rotate-45 transition">
                <ArrowUpRight />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
