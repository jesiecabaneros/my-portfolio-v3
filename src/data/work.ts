// n8n automations I built for businesses, plus my personal projects. `featured` items also appear in the Selected work reel.

export type Group = "n8n automations" | "Personal apps" | "Telegram bots";

export type WorkItem = {
  title: string;
  blurb: string;
  group: Group;
  tags: string[];
  featured?: boolean;
  link?: string;
};

export const work: WorkItem[] = [
  // ---- n8n automations (production) ----
  { title: "Booking & Enquiry Assistant", group: "n8n automations", featured: true, tags: ["n8n", "Pinecone RAG", "Claude", "Gmail"],
    blurb: "Reads new emails and website form entries, sorts bookings from questions, and drafts replies from a knowledge base of rooms, prices and FAQs. The owner reviews every draft on Telegram before it goes out.",
    link: "https://www.loom.com/share/68f6614206d64c47a8304a618848a64d" },
  { title: "Maintenance Request Tracker", group: "n8n automations", featured: true, tags: ["n8n", "GoHighLevel SMS", "Airtable"],
    blurb: "Restaurant maintenance requests come in by SMS or form and land in Airtable. Operators get SMS reminders of jobs due today and in 3 days, reply with a finish date, and get asked on the due day if it's done." },
  { title: "Telegram Business Assistant", group: "n8n automations", featured: true, tags: ["n8n", "Telegram", "Notion", "OpenAI"],
    blurb: "One Telegram bot for the day: daily email check, start and end of day summaries, draft emails, reminders, and Notion tasks assigned to the team." },

  // ---- Personal apps ----
  { title: "Singalong", group: "Personal apps", featured: true, tags: ["React", "YouTube", "Realtime"],
    blurb: "Party karaoke: songs play on the TV, guests join with a 4-letter code and queue from their phones.",
    link: "https://singalong-karaoke.vercel.app" },
  { title: "Mole Hunt", group: "Personal apps", featured: true, tags: ["Party game", "Realtime"],
    blurb: "TV + phones word game. Everyone has the secret word except the mole. Find them.",
    link: "https://mole-hunt-three.vercel.app" },
  { title: "LyricsSync", group: "Personal apps", featured: true, tags: ["Swift", "iOS", "Widget"],
    blurb: "Time-synced lyrics for whatever Spotify is playing. Made for the car mount." },
  { title: "DebtTracker", group: "Personal apps", featured: true, tags: ["SwiftUI", "SwiftData"],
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

  // ---- Telegram bots ----
  { title: "Claude on Telegram", group: "Telegram bots", featured: true, tags: ["Telegram", "Claude Code"],
    blurb: "A private Telegram channel to my Claude Code session, so I can give it work from my phone." },
  { title: "Card Due-Date Bot", group: "Telegram bots", featured: true, tags: ["Telegram", "Python", "Cron"],
    blurb: "A 7am Telegram message when a credit card payment is due within 7 days. One command records a payment." },
];

export const groups: Group[] = ["n8n automations", "Personal apps", "Telegram bots"];
