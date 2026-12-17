import { useRef } from "react";
import { gsap, useGSAP, magnetic, reducedMotion } from "../../lib/motion";
import { profile } from "../../data/profile";
import { Split } from "./Split";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    magnetic(ref.current!);
    if (reducedMotion()) return;
    const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.3 });
    tl.from(".char", { yPercent: 120, rotateX: -80, opacity: 0, stagger: 0.025, duration: 1.2 })
      .fromTo(".hero-sub", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, "-=0.8")
      .fromTo(".hero-cta > *", { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.8 }, "-=0.7");
    // hero sinks back as you scroll away
    gsap.to(".hero-inner", { scale: 0.86, opacity: 0, yPercent: -10, ease: "none",
      scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
  }, { scope: ref });

  return (
    <section id="top" ref={ref} className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden">
      <div aria-hidden className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="hero-inner relative text-center px-6 [perspective:800px]">
        <p className="hero-sub mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> Open to AI engineering work
        </p>
        <h1 className="text-[15vw] md:text-[8.5rem] leading-[0.9] font-extrabold tracking-[-0.04em]">
          <span className="block overflow-hidden"><Split text="Jesie" /></span>
          <span className="block overflow-hidden"><Split text="Cabaneros" className="bg-gradient-to-b from-fuchsia-200 to-indigo-400 bg-clip-text text-transparent" /></span>
        </h1>
        <p className="hero-sub mx-auto mt-6 max-w-xl text-lg text-white/60">{profile.role}. {profile.line}</p>
        <div className="hero-cta mt-10 flex flex-wrap justify-center gap-3">
          <a data-magnetic href="#work" className="rounded-full bg-white text-black px-7 py-3.5 font-semibold">See the work</a>
          <a data-magnetic href="#contact" className="rounded-full border border-white/20 px-7 py-3.5 font-semibold hover:bg-white/10 transition">Get in touch</a>
          <a data-magnetic href={profile.resume} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/20 px-7 py-3.5 font-semibold hover:bg-white/10 transition">My resume</a>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs tracking-[0.3em] text-white/40">SCROLL</div>
    </section>
  );
}
