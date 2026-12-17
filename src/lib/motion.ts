// Shared motion helpers: GSAP + ScrollTrigger + Lenis smooth scroll.
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, useGSAP);
export { gsap, ScrollTrigger, useGSAP };

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Smooth scroll, driven by GSAP's ticker so ScrollTrigger stays in sync. */
export function useLenis() {
  useEffect(() => {
    if (reducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.1 });
    lenis.scrollTo(0, { immediate: true }); // always start at the top so the intro plays
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // anchor links scroll smoothly too
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a[href^='#']") as HTMLAnchorElement | null;
      if (!a) return;
      e.preventDefault();
      lenis.scrollTo(a.getAttribute("href")!, { offset: -20 });
    };
    document.addEventListener("click", onClick);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); document.removeEventListener("click", onClick); };
  }, []);
}

/** Counts every [data-count] element up from 0 when it scrolls into view. */
export function countUp(scope: Element) {
  scope.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
    const end = Number(el.dataset.count);
    const obj = { v: 0 };
    gsap.to(obj, {
      v: end, duration: 1.6, ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 85%" },
      onUpdate: () => { el.textContent = Math.round(obj.v).toString(); },
    });
  });
}

/** Buttons that lean toward the cursor. */
export function magnetic(scope: Element) {
  scope.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
    const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" });
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.35);
      yTo((e.clientY - r.top - r.height / 2) * 0.35);
    });
    el.addEventListener("mouseleave", () => { xTo(0); yTo(0); });
  });
}

/** A soft light that follows the cursor inside every .tile (reads --mx/--my in CSS). */
export function spotlight(scope: Element) {
  scope.querySelectorAll<HTMLElement>(".tile").forEach((t) => {
    t.addEventListener("mousemove", (e) => {
      const r = t.getBoundingClientRect();
      t.style.setProperty("--mx", `${e.clientX - r.left}px`);
      t.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}

/** Section headings: letters rise into place when scrolled to. */
export function revealHeadings(scope: Element) {
  scope.querySelectorAll<HTMLElement>(".reveal-heading").forEach((h) => {
    gsap.from(h.querySelectorAll(".char"), { yPercent: 100, opacity: 0, stagger: 0.02, duration: 0.8, ease: "power4.out",
      scrollTrigger: { trigger: h, start: "top 85%" } });
  });
}
