import { useEffect, useRef, useState } from "react";
import { ProfilePhoto } from "./ProfilePhoto";
import { usePrefersReducedMotion } from "./useReveal";

type Exchange = { q: string; a: string };

const EXCHANGES: Exchange[] = [
  {
    q: "What do you actually build?",
    a: "AI systems that non-technical people can actually run. Retrieval over messy business data, agents that do real work, and automation wired across n8n, Make and Zapier — with eight years of production frontend underneath all of it.",
  },
  {
    q: "What's your stack?",
    a: "TypeScript end to end. React and Next.js on top, Angular when the enterprise calls for it. On the AI side: Claude and the Agent SDK, MCP, streaming UIs, vector search and evals — wired so the model's latency never shows.",
  },
  {
    q: "Are you available?",
    a: "Yes — open to AI engineering roles and focused consulting. The contact form below is the fastest route, or reach me directly at jccabaneros18@gmail.com.",
  },
];

const CHARS_PER_TICK = 2;
const TICK_MS = 12;
const THINKING_MS = 650;

/** Reveals `text` progressively once `active` is true. Instant if motion is reduced. */
function useStreamedText(text: string, active: boolean, instant: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) {
      setCount(0);
      return;
    }
    if (instant) {
      setCount(text.length);
      return;
    }
    setCount(0);
    const id = window.setInterval(() => {
      setCount((prev) => {
        if (prev >= text.length) {
          window.clearInterval(id);
          return text.length;
        }
        return prev + CHARS_PER_TICK;
      });
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [text, active, instant]);

  return { shown: text.slice(0, count), done: count >= text.length };
}

export function Hero() {
  const [index, setIndex] = useState(0);
  const [thinking, setThinking] = useState(true);
  const reduced = usePrefersReducedMotion();
  const timer = useRef<number | undefined>(undefined);

  const exchange = EXCHANGES[index];
  const { shown, done } = useStreamedText(exchange.a, !thinking, reduced);

  useEffect(() => {
    setThinking(true);
    timer.current = window.setTimeout(
      () => setThinking(false),
      reduced ? 0 : THINKING_MS,
    );
    return () => window.clearTimeout(timer.current);
  }, [index, reduced]);

  return (
    <section className="relative isolate overflow-hidden bg-[#08090e] px-4 py-24 text-white sm:px-6 md:py-28 lg:px-8">
      <div
        aria-hidden
        className="absolute left-1/2 top-0 h-[30rem] w-[46rem] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-[130px]"
      />

      <div className="relative mx-auto max-w-3xl">
        <div className="reveal text-center">
          <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
            Jesie Cabaneros is an{" "}
            <span className="shimmer bg-gradient-to-r from-indigo-300 via-fuchsia-300 to-indigo-300 bg-clip-text text-transparent">
              AI Solutions Developer
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-white/50">
            Ask the portfolio directly. It answers like the person who built it.
          </p>
        </div>

        <div className="reveal reveal-delay-1 mt-12 rounded-2xl border border-white/10 bg-white/[0.03] p-4 shadow-2xl backdrop-blur md:p-6">
          {/* question */}
          <div className="flex justify-end">
            <p className="max-w-[80%] rounded-2xl rounded-br-sm bg-indigo-500/90 px-4 py-2.5 text-sm shadow-lg shadow-indigo-900/40">
              {exchange.q}
            </p>
          </div>

          {/* answer */}
          <div className="mt-5 flex gap-3">
            <div className="relative h-9 w-9 shrink-0">
              {!reduced && (
                <span
                  aria-hidden
                  className="absolute inset-0 rounded-full bg-sky-400/40 [animation:ping-soft_2.4s_ease-out_infinite]"
                />
              )}
              <ProfilePhoto
                compact
                className="relative h-9 w-9 rounded-full ring-2 ring-sky-400/60"
              />
            </div>

            <div
              aria-live="polite"
              className="min-h-[7rem] max-w-[85%] rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.04] px-4 py-3 text-sm leading-relaxed text-white/80"
            >
              {thinking ? (
                <span className="flex gap-1.5 py-1.5" aria-label="Thinking">
                  {[0, 150, 300].map((delay) => (
                    <span
                      key={delay}
                      className="h-2 w-2 rounded-full bg-white/50 [animation:float-dot_1s_ease-in-out_infinite]"
                      style={{ animationDelay: `${delay}ms` }}
                    />
                  ))}
                </span>
              ) : (
                <>
                  {shown}
                  {!done && (
                    <span
                      aria-hidden
                      className="ml-0.5 inline-block h-4 w-[2px] translate-y-[3px] bg-sky-300 [animation:caret_1s_step-end_infinite]"
                    />
                  )}
                </>
              )}
            </div>
          </div>

          {/* prompts */}
          <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-4">
            {EXCHANGES.map((item, i) => (
              <button
                key={item.q}
                type="button"
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className={`rounded-full border px-3.5 py-1.5 text-xs transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                  i === index
                    ? "border-indigo-400/60 bg-indigo-500/20 text-white"
                    : "border-white/10 bg-white/[0.03] text-white/60 hover:border-white/30 hover:text-white"
                }`}
              >
                {item.q}
              </button>
            ))}
          </div>
        </div>

        <div className="reveal reveal-delay-2 mt-10 flex flex-wrap justify-center gap-3">
          <a
            href="#contact"
            className="rounded-xl bg-white px-6 py-3 font-medium text-[#08090e] transition hover:scale-[1.03]"
          >
            Hire me
          </a>
          <a
            href="#experience"
            className="rounded-xl border border-white/15 px-6 py-3 font-medium transition hover:bg-white/10"
          >
            See the work
          </a>
          <a
            href="/JesieCabanerosResume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-white/15 px-6 py-3 font-medium transition hover:bg-white/10"
          >
            My resume
          </a>
        </div>
      </div>
    </section>
  );
}
