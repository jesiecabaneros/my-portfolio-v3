import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { gsap, useGSAP, countUp, magnetic, spotlight, reducedMotion } from "../../lib/motion";
import { work } from "../../data/work";
import { mono, tile } from "./styles";

const terminal = [
  "$ claude \"build a karaoke party app\"",
  "✓ React + realtime rooms",
  "✓ deployed to Vercel",
  "$ open singalong-karaoke.vercel.app",
  "✓ party started",
].join("\n");

/** Types the terminal lines out, pauses, then starts again. */
function Typer() {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reducedMotion()) { setN(terminal.length); return; }
    const id = setInterval(() => setN((v) => (v >= terminal.length + 40 ? 0 : v + 1)), 45);
    return () => clearInterval(id);
  }, []);
  return <pre className="whitespace-pre-wrap text-[13px] leading-6 text-lime-300" style={mono}>{terminal.slice(0, n)}<span className="animate-pulse">▍</span></pre>;
}

export function Bento() {
  const ref = useRef<HTMLElement>(null);
  const live = work.filter((w) => w.link && w.group !== "n8n automations");

  useGSAP(() => {
    const el = ref.current!;
    magnetic(el); countUp(el); spotlight(el);
    if (reducedMotion()) return;
    gsap.fromTo(".tile", { opacity: 0, y: 80, scale: 0.85, rotate: () => gsap.utils.random(-8, 8) },
      { opacity: 1, y: 0, scale: 1, rotate: 0, stagger: { each: 0.07, from: "random" }, duration: 1, ease: "back.out(1.4)",
        scrollTrigger: { trigger: el, start: "top 80%" } });
    gsap.to(".ring", { rotate: 360, duration: 14, repeat: -1, ease: "none" });
    gsap.to(".float", { y: -10, duration: 2, yoyo: true, repeat: -1, ease: "sine.inOut" });
  }, { scope: ref });

  return (
    <section ref={ref} className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 auto-rows-[minmax(140px,auto)] gap-3">
      <div className={`${tile} grid place-items-center`}>
        <div className="relative h-28 w-28">
          <svg className="ring absolute inset-0" viewBox="0 0 100 100" aria-hidden>
            <defs><path id="ring-path" d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" /></defs>
            <text fontSize="9" fill="rgba(255,255,255,0.6)" style={mono}><textPath href="#ring-path" textLength="248" lengthAdjust="spacing">AI SOLUTIONS DEVELOPER • BUILDER •</textPath></text>
          </svg>
          <div className="absolute inset-6 grid place-items-center rounded-full bg-gradient-to-br from-indigo-400 to-fuchsia-500 text-2xl font-black">JC</div>
        </div>
      </div>
      <div className={`${tile} flex flex-col justify-between`}>
        <Sparkles className="float text-fuchsia-300" />
        <div><div className="text-5xl font-extrabold"><span data-count={work.length}>{work.length}</span></div><div className="text-sm text-white/50">things built</div></div>
      </div>
      <div className={`${tile} col-span-2 !bg-black/60`}>
        <div className="flex gap-1.5 mb-3"><span className="h-3 w-3 rounded-full bg-red-500/80" /><span className="h-3 w-3 rounded-full bg-yellow-500/80" /><span className="h-3 w-3 rounded-full bg-green-500/80" /></div>
        <Typer />
      </div>
      <div className={`${tile} flex flex-col justify-between`}>
        <div className="text-5xl font-extrabold"><span data-count={8}>8</span>+</div><div className="text-sm text-white/50">years shipping code</div>
      </div>
      <a data-magnetic href="#contact" className={`${tile} flex flex-col justify-between !bg-gradient-to-br from-indigo-500 to-fuchsia-500 group`}>
        <ArrowUpRight className="h-8 w-8 group-hover:rotate-45 transition" /><span className="text-2xl font-bold">Let's talk</span>
      </a>
      <div className={`${tile} col-span-2`}>
        <div className="text-xs uppercase tracking-widest text-white/40 mb-3" style={mono}>Try them live</div>
        <div className="flex flex-col gap-2">
          {live.map((w) => (
            <a key={w.title} href={w.link} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-xl bg-white/[0.05] px-4 py-2.5 hover:bg-white/10 transition">
              <span className="font-semibold">{w.title}</span><ArrowUpRight className="h-4 w-4 text-fuchsia-300 group-hover:rotate-45 transition" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
