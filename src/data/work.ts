// Everything shown in the Work sections. `featured` items also appear in the Selected work reel.

export type Group = "Business kits" | "Claude skills & tools" | "Personal apps" | "Telegram & automations";

export type WorkItem = {
  title: string;
  blurb: string;
  group: Group;
  tags: string[];
  featured?: boolean;
  link?: string;
};

export const work: WorkItem[] = [
  // ---- Business kits ----
  { title: "Launch Guard", group: "Business kits", featured: true, tags: ["Security", "Claude Code"],
    blurb: "Checks an app before real people or real money touch it: reads the code, knocks on the front door logged out, and offers fixes on a branch." },
  { title: "FormForge", group: "Business kits", featured: true, tags: ["Next.js", "Prisma", "Neon", "Vercel"],
    blurb: "A self-hosted Typeform alternative. Build forms by chatting, share a link, ask Claude about the responses." },
  { title: "InboxPilot", group: "Business kits", featured: true, tags: ["Gmail", "Outlook", "Triage"],
    blurb: "Sorts an inbox into reply, do and read, drafts the replies, and chases what's gone quiet. Never sends on its own." },
  { title: "Pulse Scorecard", group: "Business kits", tags: ["Xero", "Scorecards"],
    blurb: "Picks the 5–7 numbers that matter, reads them from the tools a business already uses, and builds a weekly traffic-light scorecard." },
  { title: "Away Mode", group: "Business kits", featured: true, tags: ["Handover", "Inbox"],
    blurb: "Gets an owner ready to step away for a week: who covers what, what's due, and what customers hear." },
  { title: "Margin Watch", group: "Business kits", featured: true, tags: ["Invoices", "Python"],
    blurb: "Compares supplier invoices with a price book and flags price rises before they eat the margin." },
  { title: "Callback Brief", group: "Business kits", tags: ["Automation", "macOS"],
    blurb: "A 7am weekday page of every missed call, who it was, and a ready reply." },
  { title: "OnePost", group: "Business kits", tags: ["Social", "Approval hook"],
    blurb: "Write one post and send it to every channel, only after you say \"post it\"." },
  { title: "CRM Recap", group: "Business kits", featured: true, tags: ["GoHighLevel", "Reports"],
    blurb: "A read-only report that shows a client everything their CRM did for them this month." },
  { title: "Lead Scout", group: "Business kits", tags: ["Lead gen", "Agents"],
    blurb: "Finds local businesses that fit and a real contact email for each. 30 of 36 test sites gave one." },
  { title: "Scriptcast", group: "Business kits", tags: ["Remotion", "ElevenLabs"],
    blurb: "Interview → script → voiceover → music → render. Narrated videos made by chatting." },
  { title: "Theme Sandbox", group: "Business kits", tags: ["Shopify CLI"],
    blurb: "Lets a store owner change their theme without ever touching the live store by mistake." },
  { title: "Daylog", group: "Business kits", featured: true, tags: ["Claude Code", "Logs"],
    blurb: "Turns a day of AI sessions into a plain-English journal of what got done." },
  { title: "CareDocs", group: "Business kits", tags: ["Compliance", "Docs"],
    blurb: "Drafts the compliance documents a disability-support provider needs, from one short interview." },
  { title: "Flutter Copilot", group: "Business kits", featured: true, tags: ["Flutter", "Dart"],
    blurb: "Sets Claude up as a careful Flutter developer, with checks that run before anything is called done." },
  { title: "Logo to Palette", group: "Business kits", tags: ["Design", "Colour"],
    blurb: "Drop in a logo, get a full colour palette and brand sheet." },
  { title: "Skill Radar", group: "Business kits", tags: ["Reports"],
    blurb: "One visual page of every skill on a machine, what it does, and what's broken." },
  { title: "Reply Library", group: "Business kits", tags: ["Copy"],
    blurb: "The 20 customer messages every business sends, written for that business type." },
  { title: "Codebase X-Ray", group: "Business kits", tags: ["Repomix", "Audit"],
    blurb: "A plain-English receipt of what's inside a codebase someone built for you." },
  { title: "Campaign Doctor", group: "Business kits", tags: ["Klaviyo", "Mailchimp"],
    blurb: "Reads email campaigns and says what is actually wrong, in order of what matters." },
  { title: "Contrast-Safe UI", group: "Business kits", tags: ["Next.js", "Accessibility"],
    blurb: "Eight palettes for Next.js that can't ship a colour-contrast failure." },
  { title: "Hero Motion", group: "Business kits", tags: ["Web", "Video"],
    blurb: "Adds an animated video hero section to an existing website." },
  { title: "Agent Relay", group: "Business kits", tags: ["Multi-agent", "Grok"],
    blurb: "Lets one AI plan and hand work to another, with a rulebook so neither goes off script." },

  // ---- Claude skills & tools ----
  { title: "Knowledge Vault", group: "Claude skills & tools", tags: ["Knowledge", "Markdown"],
    blurb: "Turns a folder of notes, docs or transcripts into a brain Claude can answer from and cite." },
  { title: "Skill Suggest", group: "Claude skills & tools", tags: ["Hooks", "Node"],
    blurb: "Reads each prompt and suggests the right installed skill. Tuned to stay quiet unless it's sure." },
  { title: "Ping Me", group: "Claude skills & tools", tags: ["macOS", "Hooks"],
    blurb: "A ping on your Mac when Claude finishes or needs you." },
  { title: "Usage Meter", group: "Claude skills & tools", tags: ["CLI"],
    blurb: "Shows Claude and Codex usage live in the terminal status bar." },
  { title: "Skill Test Bench", group: "Claude skills & tools", tags: ["Agent SDK", "Testing"],
    blurb: "Runs a skill end to end with agents and reports what broke." },
  { title: "Idea Checker", group: "Claude skills & tools", tags: ["Research"],
    blurb: "Checks a new product idea against everything already built, before anyone builds a duplicate." },
  { title: "Sheet FAQ Bot", group: "Claude skills & tools", tags: ["Next.js", "Agent SDK", "Sheets"],
    blurb: "Answers questions from FAQs kept in a Google Sheet. Runs on Vercel's free tier." },
  { title: "YouTube Transcript MCP", group: "Claude skills & tools", tags: ["MCP"],
    blurb: "An MCP server that pulls any YouTube video's captions into Claude." },
  { title: "Time Tracker", group: "Claude skills & tools", tags: ["Self-hosted"],
    blurb: "A rebranded open-source time tracker, tested and patched to run locally." },

  // ---- Personal apps ----
  { title: "Singalong", group: "Personal apps", featured: true, tags: ["React", "YouTube", "Realtime"],
    blurb: "Party karaoke: songs play on the TV, guests join with a 4-letter code and queue from their phones.",
    link: "https://singalong-karaoke.vercel.app" },
  { title: "Mole Hunt", group: "Personal apps", featured: true, tags: ["Party game", "Realtime"],
    blurb: "TV + phones word game. Everyone has the secret word except the mole. Find them.",
    link: "https://mole-hunt-three.vercel.app" },
  { title: "LyricsSync", group: "Personal apps", tags: ["Swift", "iOS", "Widget"],
    blurb: "Time-synced lyrics for whatever Spotify is playing. Made for the car mount." },
  { title: "DebtTracker", group: "Personal apps", tags: ["SwiftUI", "SwiftData"],
    blurb: "Tracks salary, debts and payments on iPhone, with AI suggestions. No backend." },
  { title: "Sky Authentic Kicks", group: "Personal apps", tags: ["Reselling", "Content"],
    blurb: "A small sneaker reselling venture back home: strategy, fun-run demand tracker and post copy." },
  { title: "Shopping List", group: "Personal apps", tags: ["Flutter"],
    blurb: "A simple Flutter shopping list app." },
  { title: "Weather Forecast", group: "Personal apps", tags: ["Flutter"],
    blurb: "A Flutter weather app." },
  { title: "Task Management API", group: "Personal apps", tags: ["NestJS", "TypeScript"],
    blurb: "A NestJS task API." },
  { title: "This portfolio", group: "Personal apps", featured: true, tags: ["Vite", "React", "Tailwind"],
    blurb: "The site you're on. Third version.", link: "https://my-portfolio-v3-jesie.vercel.app" },

  // ---- Telegram & automations ----
  { title: "Claude on Telegram", group: "Telegram & automations", featured: true, tags: ["Telegram", "Claude Code"],
    blurb: "A private Telegram channel to my Claude Code session, so I can give it work from my phone." },
  { title: "Card Due-Date Bot", group: "Telegram & automations", featured: true, tags: ["Telegram", "Python", "Cron"],
    blurb: "A 7am Telegram message when a credit card payment is due within 7 days. One command records a payment." },
  { title: "Reddit Pain Finder", group: "Telegram & automations", tags: ["Playwright", "Research"],
    blurb: "Reads small-business subreddits and ranks the problems owners keep complaining about." },
];

export const groups: Group[] = ["Business kits", "Claude skills & tools", "Personal apps", "Telegram & automations"];
