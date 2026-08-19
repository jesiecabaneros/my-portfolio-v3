import { useEffect, useRef, useState } from "react";

type Group = {
  category: string;
  blurb: string;
  tools: string[];
};

// The stack used to actually build and ship AI systems.
const AI_STACK: Group[] = [
  {
    category: "Models & Assistants",
    blurb: "The engines I build on, picked per job rather than per hype cycle.",
    tools: ["Claude", "ChatGPT", "Gemini", "Anthropic API", "OpenAI API"],
  },
  {
    category: "Automation Platforms",
    blurb: "Where the workflows live — the connective tissue between tools.",
    tools: ["n8n", "Make", "Zapier", "Webhooks", "Cron & schedulers"],
  },
  {
    category: "Agents & Frameworks",
    blurb: "Turning a model into something that does the work, not just talks.",
    tools: ["Claude Code", "Claude Agent SDK", "MCP", "Vercel AI SDK", "Tool calling"],
  },
  {
    category: "Data & Retrieval",
    blurb: "Giving models the context they need without dumping the whole database.",
    tools: ["RAG pipelines", "Vector search", "Supabase", "Airtable", "Postgres"],
  },
  {
    category: "Integrations",
    blurb: "The systems a business already runs on, wired into the AI layer.",
    tools: ["Notion", "Linear", "HubSpot", "Slack", "Google Workspace", "Stripe"],
  },
  {
    category: "Craft",
    blurb: "The unglamorous half that decides whether any of it survives contact with users.",
    tools: ["Prompt engineering", "Evals", "Streaming UX", "Guardrails", "Cost control"],
  },
];

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return { ref, shown };
}

export function AIStack() {
  const { ref, shown } = useReveal<HTMLDivElement>();

  return (
    <div ref={ref} className="mb-16">
      <div className="mb-8 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs tracking-wide text-indigo-300">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-indigo-400 [animation:ai-ping_2.4s_ease-out_infinite]" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-indigo-400" />
          </span>
          AI &amp; Automation
        </span>
        <h3 className="mt-4 text-2xl sm:text-3xl">The AI stack I build with</h3>
        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
          Models are the easy part. Most of the value is in the plumbing around them.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {AI_STACK.map((group, i) => (
          <div
            key={group.category}
            style={{ transitionDelay: `${i * 70}ms` }}
            className={`group relative overflow-hidden rounded-xl border border-border bg-card p-5 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-indigo-400/40 ${
              shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            {/* hover wash */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-fuchsia-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative">
              <h4 className="text-base font-medium">{group.category}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {group.blurb}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-border bg-muted/50 px-2 py-1 text-xs text-foreground/80 transition-colors group-hover:border-indigo-400/25"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
