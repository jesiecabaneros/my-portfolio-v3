// PROTOTYPE — Variant C: "Editorial"
// Full-bleed portrait column, oversized type overlapping it, stat rail along the bottom.
// No card, no chat. Structure: magazine cover. Primary affordance: the name itself.
import { ProfilePhoto } from "./ProfilePhoto";

export const NAME_C = "Editorial";

const MARQUEE = [
  "RAG pipelines",
  "tool-calling agents",
  "streaming UIs",
  "evals",
  "vector search",
  "TypeScript",
  "React",
  "Next.js",
  "Angular",
];

export function HeroVariantC() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-[#0a0a0c] text-white">
      {/* portrait column, full height, bleeding off the right edge */}
      <div className="absolute inset-y-0 right-0 w-full md:w-[46%]">
        <div className="relative h-full w-full">
          <ProfilePhoto className="h-full w-full opacity-40 grayscale md:opacity-100 md:grayscale-0" />
          {/* feather the image into the page instead of a hard edge */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0c] via-[#0a0a0c]/70 to-transparent md:via-[#0a0a0c]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-[#0a0a0c]/60" />
          {/* scanline sweep */}
          <div className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-sky-400/10 to-transparent [animation:pt-scan_6s_linear_infinite]" />
        </div>
      </div>

      {/* organic colour blob behind the type */}
      <div className="absolute -left-24 top-1/4 h-96 w-96 bg-gradient-to-br from-indigo-600/30 to-fuchsia-600/20 blur-3xl [animation:pt-blob_14s_ease-in-out_infinite]" />

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-24">
        <div className="pt-rise max-w-2xl">
          <p className="text-xs uppercase tracking-[0.35em] text-white/40">
            AI Engineer · Philippines · Remote
          </p>

          <h1 className="mt-6 text-[clamp(3rem,11vw,8rem)] font-semibold leading-[0.86] tracking-tighter">
            Jesie
            <br />
            <span className="bg-gradient-to-br from-white via-indigo-200 to-fuchsia-300 bg-clip-text text-transparent">
              Cabaneros
            </span>
          </h1>

          <div className="mt-8 max-w-lg border-l-2 border-indigo-400/60 pl-5">
            <p className="text-lg leading-relaxed text-white/70">
              I spent eight years making interfaces fast and humane. Now I build the
              layer where models meet people — retrieval, agents, and streaming UI
              that hides every millisecond of inference.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="rounded-full bg-white px-7 py-3 font-medium text-[#0a0a0c] transition hover:scale-[1.03]"
            >
              Start a conversation
            </a>
            <a
              href="#work"
              className="rounded-full border border-white/20 px-7 py-3 font-medium transition hover:bg-white/10"
            >
              Selected work
            </a>
          </div>
        </div>
      </div>

      {/* marquee rail */}
      <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-[#0a0a0c]/80 py-3 backdrop-blur">
        <div className="flex gap-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <div className="flex shrink-0 gap-8 [animation:pt-marquee_28s_linear_infinite]">
            {[...MARQUEE, ...MARQUEE].map((t, i) => (
              <span
                key={i}
                className="whitespace-nowrap text-xs uppercase tracking-[0.2em] text-white/35"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
