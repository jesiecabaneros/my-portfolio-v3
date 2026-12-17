import { useRef, useState } from "react";
import { Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import { gsap, useGSAP, magnetic, spotlight, reducedMotion } from "../../lib/motion";
import { profile } from "../../data/profile";
import { Split } from "./Split";
import { tile } from "./styles";

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useGSAP(() => {
    magnetic(ref.current!); spotlight(ref.current!);
    if (reducedMotion()) return;
    gsap.from(".char", { y: 80, opacity: 0, stagger: 0.02, duration: 1, ease: "back.out(1.7)", scrollTrigger: { trigger: ref.current, start: "top 75%" } });
    gsap.fromTo(".tile", { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.9, ease: "back.out(1.4)",
      scrollTrigger: { trigger: ".contact-tiles", start: "top 85%" } });
  }, { scope: ref });

  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* mailto still works */ }
  };

  return (
    <section id="contact" ref={ref} className="max-w-6xl mx-auto px-4 py-28 text-center">
      <h2 className="text-[13vw] md:text-[7rem] font-extrabold leading-none tracking-[-0.04em]"><Split text="Let's build" /><br /><Split text="something." /></h2>
      <div className="contact-tiles mt-16 grid md:grid-cols-4 gap-3 text-left">
        <div className={`${tile} md:col-span-2 !bg-gradient-to-br from-indigo-500 to-fuchsia-500 flex flex-col justify-between min-h-[220px]`}>
          <Mail className="h-8 w-8" />
          <div>
            <a data-magnetic href={`mailto:${profile.email}`} className="block text-4xl font-extrabold tracking-tight">Say hi</a>
            <button onClick={copy} className="mt-2 inline-flex items-center gap-2 font-medium text-white/85 hover:text-white">
              {profile.email} {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className={`${tile} flex flex-col justify-between hover:border-white/30`}><Github className="h-8 w-8" /><span className="text-xl font-bold">GitHub ↗</span></a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={`${tile} flex flex-col justify-between hover:border-white/30`}><Linkedin className="h-8 w-8" /><span className="text-xl font-bold">LinkedIn ↗</span></a>
      </div>
      <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/40">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="hover:text-white">Download resume ↗</a>
      </footer>
    </section>
  );
}
