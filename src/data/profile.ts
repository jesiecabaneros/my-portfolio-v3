// Profile text used across the page.

export const profile = {
  name: "Jesie Cabaneros",
  role: "AI Solutions Developer",
  line: "I build AI tools that business owners can actually run — on eight years of production frontend.",
  email: "jccabaneros18@gmail.com",
  github: "https://github.com/jesiecabaneros",
  linkedin: "https://www.linkedin.com/in/jesie-cabaneros-53a03916b/",
  resume: "/JesieCabanerosResume.pdf",
};

export const about = [
  "I started in Angular, moved through React and Next.js, and now build AI systems people without a tech background can run themselves.",
  "Most of the value isn't the model. It's the plumbing around it: the data it reads, the tools it calls, the guardrails that stop it doing something silly, and a screen that makes sense to the person using it.",
];

export const stack = [
  { group: "Models", tools: ["Claude", "ChatGPT", "Gemini", "Anthropic API", "OpenAI API"] },
  { group: "Agents", tools: ["Claude Code", "Agent SDK", "MCP", "Vercel AI SDK", "Tool calling"] },
  { group: "Automation", tools: ["n8n", "Make", "Zapier", "Webhooks", "Cron"] },
  { group: "Data", tools: ["RAG", "Vector search", "Supabase", "Postgres", "Airtable"] },
  { group: "Frontend", tools: ["React", "Next.js", "Angular", "TypeScript", "Tailwind", "GSAP"] },
  { group: "Mobile", tools: ["Swift", "SwiftUI", "Flutter"] },
];

export const allTools = stack.flatMap((s) => s.tools);

export const experience = [
  { role: "AI Solutions Developer", company: "SELRAI", when: "Sep 2025 — Dec 2026",
    points: ["Built and shipped AI kits that business owners install in two commands.",
      "LLM tools on the Claude Agent SDK and MCP, wired into Airtable, HubSpot, Notion and Linear.",
      "Self-hosted form platform (Next.js, Prisma, Neon, Vercel) running live for clients.",
      "Ran hands-on workshops so owners could run the systems themselves."] },
  { role: "Front-end Developer", company: "Hypersense Software", when: "May 2022 — Sep 2025",
    points: ["Responsive web apps in Angular and Next.js.", "Reusable component libraries that cut build time on new projects.",
      "Turned designers' wireframes into production code."] },
  { role: "Front-end Developer", company: "Hyperstacks Inc.", when: "Jul 2018 — May 2022",
    points: ["Landing pages, dashboards and web apps in WordPress and Angular.", "Full redesigns that improved navigation, visuals and search ranking."] },
  { role: "Web Developer Intern", company: "Syntactics Inc.", when: "Nov 2017 — Feb 2018",
    points: ["Fixed and sped up existing sites.", "PSD to responsive WordPress."] },
];

export const certs = [
  { title: "Building with the Claude API", issuer: "Anthropic", url: "https://verify.skilljar.com/c/nta7km4chpyp",
    blurb: "Messages API, tool use, RAG, prompt caching, evals and agent workflows." },
  { title: "Introduction to Model Context Protocol", issuer: "Anthropic", url: "https://verify.skilljar.com/c/3q5i4nt2rob6",
    blurb: "Building MCP servers and clients: tools, resources and prompts." },
  { title: "Claude Code in Action", issuer: "Anthropic", url: "https://verify.skilljar.com/c/hmzko25hgia3",
    blurb: "Using Claude Code day to day: context, hooks, MCP and automation." },
];
