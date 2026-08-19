// PROTOTYPE — Variant B: "Ask Me Anything"
// The hero IS a chat with an AI. Centred single column, conversational hierarchy.
// Photo appears small, as the assistant's avatar on the reply — it reads as "he is the model".
// Primary affordance: the suggested-prompt chips.
import { useEffect, useRef, useState } from "react";
import { ProfilePhoto } from "./ProfilePhoto";

export const NAME_B = "Ask Me Anything";

const QA: { q: string; a: string }[] = [
  {
    q: "What do you actually build?",
    a: "LLM-backed product surfaces. Retrieval pipelines over messy company data, tool-calling agents that do real work, and the front ends that make both feel instant. Eight years of production frontend underneath all of it.",
  },
  {
    q: "What's your stack?",
    a: "TypeScript end to end. React and Next.js on top, Angular when the enterprise calls for it. For the AI layer: streaming UIs, vector search, evals, and function calling — wired so the model's latency never shows.",
  },
  {
    q: "Are you available?",
    a: "Yes — open to AI engineering roles and focused consulting. Fastest route is the contact form below, or straight to jccabaneros18@gmail.com.",
  },
];

function useStream(text: string, on: boolean) {
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(0);
    if (!on) return;
    const id = setInterval(() => {
      setN((p) => {
        if (p >= text.length) {
          clearInterval(id);
          return p;
        }
        return p + 2;
      });
    }, 12);
    return () => clearInterval(id);
  }, [text, on]);
  return text.slice(0, n);
}

export function HeroVariantB() {
  const [active, setActive] = useState(0);
  const [thinking, setThinking] = useState(true);
  const streamed = useStream(QA[active].a, !thinking);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    setThinking(true);
    timer.current = window.setTimeout(() => setThinking(false), 650);
    return () => window.clearTimeout(timer.current);
  }, [active]);

  return (
    <section className="relative isolate overflow-hidden bg-[#08090e] px-6 py-24 text-white md:py-28">
      <div className="absolute left-1/2 top-0 h-[30rem] w-[46rem] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-[130px]" />

      <div className="relative mx-auto max-w-3xl">
        <div className="pt-rise text-center">
          <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
            Jesie Cabaneros is an{" "}
            <span className="pt-shimmer bg-gradient-to-r from-indigo-300 via-fuchsia-300 to-indigo-300 bg-clip-text text-transparent">
              AI engineer
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-white/50">
            Ask the portfolio directly. It answers like the person who built it.
          </p>
        </div>

        {/* chat surface */}
        <div className="pt-rise mt-12 rounded-2xl border border-white/10 bg-white/[0.03] p-4 shadow-2xl backdrop-blur md:p-6">
          {/* user turn */}
          <div className="flex justify-end">
            <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-indigo-500/90 px-4 py-2.5 text-sm shadow-lg shadow-indigo-900/40">
              {QA[active].q}
            </div>
          </div>

          {/* assistant turn */}
          <div className="mt-5 flex gap-3">
            <div className="relative h-9 w-9 shrink-0">
              <span className="absolute inset-0 rounded-full bg-sky-400/40 [animation:pt-pulse-ring_2.4s_ease-out_infinite]" />
              <ProfilePhoto compact className="relative h-9 w-9 rounded-full ring-2 ring-sky-400/60" />
            </div>

            <div className="min-h-[6.5rem] max-w-[85%] rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.04] px-4 py-3 text-sm leading-relaxed text-white/80">
              {thinking ? (
                <span className="flex gap-1.5 py-1.5">
                  {[0, 150, 300].map((d) => (
                    <span
                      key={d}
                      className="h-2 w-2 rounded-full bg-white/50 [animation:pt-float_1s_ease-in-out_infinite]"
                      style={{ animationDelay: `${d}ms` }}
                    />
                  ))}
                </span>
              ) : (
                <>
                  {streamed}
                  {streamed.length < QA[active].a.length && (
                    <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-[3px] bg-sky-300 [animation:pt-caret_1s_step-end_infinite]" />
                  )}
                </>
              )}
            </div>
          </div>

          {/* prompt chips */}
          <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-4">
            {QA.map((item, i) => (
              <button
                key={item.q}
                onClick={() => setActive(i)}
                className={`rounded-full border px-3.5 py-1.5 text-xs transition ${
                  i === active
                    ? "border-indigo-400/60 bg-indigo-500/20 text-white"
                    : "border-white/10 bg-white/[0.03] text-white/60 hover:border-white/30 hover:text-white"
                }`}
              >
                {item.q}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href="#contact"
            className="rounded-xl bg-white px-6 py-3 font-medium text-[#08090e] transition hover:scale-[1.03]"
          >
            Hire me
          </a>
          <a
            href="#work"
            className="rounded-xl border border-white/15 px-6 py-3 font-medium transition hover:bg-white/10"
          >
            See the work
          </a>
        </div>
      </div>
    </section>
  );
}
