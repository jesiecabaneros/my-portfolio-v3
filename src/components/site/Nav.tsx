import { useRef } from "react";
import { gsap, useGSAP, reducedMotion } from "../../lib/motion";

const links = ["about", "work", "experience", "certs", "contact"];

export function Nav() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (!reducedMotion()) gsap.from(ref.current, { y: -40, opacity: 0, duration: 1, ease: "expo.out" });
  });
  return (
    <nav ref={ref} className="fixed top-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl px-2 py-1.5 text-sm">
      <a href="#top" className="px-3 font-semibold">JC</a>
      {links.map((s) => (
        <a key={s} href={`#${s}`} className="hidden sm:block px-3 py-1.5 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition capitalize">{s}</a>
      ))}
      <a href="#contact" className="sm:hidden px-3 py-1.5 rounded-full bg-white text-black font-medium">Contact</a>
    </nav>
  );
}
