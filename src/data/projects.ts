/**
 * PRODUCT CASE STUDIES
 * Each project gets a card on the homepage and its own page at /projects/[slug].
 * Any value starting with "TODO" is hidden on the site until you replace it.
 * Cover images live in public/projects/.
 */

export type ProjectLink = { label: string; url: string; kind: "live" | "prd" | "github" | "pdf" | "deck" | "post" };
export type ProjectSection = { id: string; heading: string; body?: string; bullets?: string[] };
export type ProjectStat = { value: string; label: string };

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  category: string;
  tag: string;
  date: string;
  role: string;
  cover: string;
  coverAlt: string;
  summary: string;
  tags: string[];
  tools: string[];
  liveUrl: string;
  liveLabel: string;
  links: ProjectLink[];
  atAGlance: ProjectStat[];
  problemStatement: string;
  sections: ProjectSection[];
  note?: string;
};

export const PROJECTS: Project[] = [
  // ───────────────────────────── 1. CHARTGLANCE ─────────────────────────────
  {
    slug: "chartglance",
    title: "ChartGlance: AI Clinical Context Assistant for PHC Doctors",
    shortTitle: "ChartGlance",
    tagline: "A quick, AI-assisted summary of the patient's ABHA records, built for a better consultation.",
    category: "0 → 1 AI product · HealthTech",
    tag: "Product Design",
    date: "2026",
    role: "Product manager and solo builder",
    cover: "/projects/chartglance.jpg",
    coverAlt: "ChartGlance cover: app icon with a heartbeat C logo and the tagline 'A quick, AI-assisted summary of the patient's ABHA records'",
    summary:
      "PHC doctors see 60–80 patients a day with almost no history. ChartGlance pulls a patient's ABHA-linked records, with consent, into a one-screen summary the doctor can read before the patient sits down.",
    tags: ["Health AI", "ABHA", "User research", "Live prototype"],
    tools: ["AI prototyping", "Vercel"],
    liveUrl: "https://chartglance.vercel.app",
    liveLabel: "Try the live prototype",
    links: [
      { label: "Live prototype", url: "https://chartglance.vercel.app", kind: "live" },
      { label: "GitHub", url: "https://github.com/tanvisenjaliya/chartglance", kind: "github" },
    ],
    atAGlance: [
      { value: "0 / 9", label: "practitioners used ABHA records to find patient history" },
      { value: "7 / 9", label: "wanted current medicines shown first" },
      { value: "8 / 9", label: "would read a 10–60 second summary" },
      { value: "< 30 s", label: "target to show the full summary card" },
    ],
    problemStatement:
      "Doctors at India's Primary Health Centres often start every consultation from scratch. They piece together a patient's history from memory, paper prescriptions and phone photos, even though over 110 crore health records are now linked to ABHA IDs. In my research, none of the 9 practitioners surveyed used ABHA records to find patient history, and both Medical Officers I interviewed still verify everything manually. With 60–80 patients a day and a few minutes per visit, the data exists but doesn't reach the doctor at the right moment.",
    sections: [
      {
        id: "the-problem",
        heading: "The problem",
        body:
          "PHC doctors lack a patient's history when it matters most. Patients forget medicine names (\"I take a BP tablet and one sugar tablet\"), records are scattered across facilities, and most ABHA IDs have only about one linked record.",
      },
      {
        id: "what-i-built",
        heading: "What I built",
        body:
          "ChartGlance is a 0 → 1 AI-native assistant that, with the patient's consent, pulls ABHA-linked records and shows a one-screen summary before the patient sits down:",
        bullets: [
          "Current medicines, chronic conditions with trends, and allergies",
          "Rule-based red flags, such as overdue follow-ups",
          "A source tag on every fact, so doctors can verify it in seconds",
          "A clear display of missing data, plus a patient-reported fallback so the queue is never blocked",
          "It summarises history only. It doesn't diagnose, and every decision stays with the doctor.",
        ],
      },
      {
        id: "research",
        heading: "Research",
        bullets: [
          "9-response practitioner survey, 2 Medical Officer interviews (PHC and CHC, Gujarat) and 23 app-store reviews",
          "0 of 9 used ABHA records; 7 of 9 want current medicines first; 8 of 9 would read a summary for 10–60 seconds",
          "Research changed the design: alerts within 10 seconds and the full card in under 30, instead of everything in 10",
        ],
      },
      {
        id: "product-strategy",
        heading: "Product strategy",
        bullets: [
          "Research surfaced 11 feature ideas, grouped into 4 solution bets; I chose 1 focused MVP: history at a glance",
          "Competitor analysis including eSanjeevani's AI-CDSS, Eka Care and ABDM-integrated EMRs",
          "RICE and MoSCoW prioritisation for the MVP",
          "North Star metric: % of OPD consultations that are \"informed\"",
          "Consent-first privacy design and a phased Gujarat rollout roadmap",
        ],
      },
      {
        id: "whats-next",
        heading: "What I'd do next",
        body: "Test the summary card with more PHC doctors and measure time-to-understanding per patient against the 30-second target.",
      },
    ],
  },

  // ───────────────────────────── 2. RENOPLANNER ─────────────────────────────
  {
    slug: "renoplanner",
    title: "RenoPlanner: AI Renovation Planner for First-Time Homeowners",
    shortTitle: "RenoPlanner",
    tagline: "Your renovation, less uncertain.",
    category: "0 → 1 AI product · Consumer",
    tag: "Product Design",
    date: "Sept 2026",
    role: "Product manager and solo builder",
    cover: "/projects/renoplanner.jpg",
    coverAlt: "RenoPlanner cover: 'Your renovation, less uncertain' with a watchlist card flagging a delayed electrical and plumbing task",
    summary:
      "A conversational AI that plans a renovation like an experienced consultant, catching the permit, budget gap or sequencing mistake nobody thought to check for. Built end to end in 5 days.",
    tags: ["Consumer AI", "0 → 1", "Conversational AI", "5-day build"],
    tools: ["Google Gemini", "Supabase", "Resend", "Replit"],
    liveUrl: "TODO: RenoPlanner live demo URL",
    liveLabel: "Try the live product",
    links: [
      { label: "Live demo", url: "TODO: RenoPlanner live demo URL", kind: "live" },
      { label: "Project deck", url: "TODO: deck PDF URL", kind: "deck" },
      { label: "Build log", url: "TODO: LinkedIn build log URL", kind: "post" },
    ],
    atAGlance: [
      { value: "5 days", label: "from idea to a working 0 → 1 product" },
      { value: "5", label: "core capabilities, prioritised from research" },
      { value: "14", label: "slide product deck with success metrics" },
      { value: "Solo", label: "built and shipped end to end as a solo builder" },
    ],
    problemStatement:
      "First-time homeowners planning a renovation often don't know about permits, building-code rules or the order trades must work in until those gaps cause delays or cost overruns. Contractors rarely carry that knowledge from one client to the next, and existing tools such as Houzz and HomeZada are either US-focused or design-only.",
    sections: [
      {
        id: "what-i-built",
        heading: "What I built",
        body:
          "RenoPlanner is an AI-native renovation planner for first-time homeowners in India. Instead of a long form, a conversational AI asks about the city, property type, scope, budget and timeline, then generates:",
        bullets: [
          "A dependency-ordered task plan, so trades happen in the right sequence",
          "A full budget breakdown",
          "Proactive risk flags specific to the actual project, not generic advice",
        ],
      },
      {
        id: "differentiator",
        heading: "The core differentiator",
        bullets: [
          "Every plan is checked for budget and timeline feasibility before you commit",
          "Every logged update, such as a delay or an overspend, triggers an immediate, specific risk recalculation",
          "When nothing is actually wrong, it says so honestly instead of manufacturing reassurance: \"Watch closely, not constantly.\"",
        ],
      },
      {
        id: "product-thinking",
        heading: "Product thinking",
        bullets: [
          "Defined the product with personas, Jobs-to-be-Done and an Opportunity Solution Tree",
          "Mapped the competitive gap: existing tools are US-focused or design-only",
          "Prioritised 5 core capabilities and defined success metrics in a 14-slide product deck",
        ],
      },
      {
        id: "how-its-built",
        heading: "How it's built",
        bullets: [
          "Google Gemini for plan and risk reasoning",
          "Supabase for the Postgres database, serverless logic and authentication",
          "Real email OTP sign-in through Supabase Auth and Resend",
          "Built and shipped on Replit as a solo builder",
        ],
      },
      {
        id: "whats-next",
        heading: "What I'd do next",
        body: "Put it in front of 5–10 first-time homeowners and track how many act on a risk flag.",
      },
    ],
  },

  // ───────────────────────────── 3. AI NETWORKING COPILOT ─────────────────────────────
  {
    slug: "networking-copilot",
    title: "AI Networking Copilot for LinkedIn: Growth Strategy and Interactive Demo",
    shortTitle: "AI Networking Copilot",
    tagline: "Turning passive scrolling into meaningful professional networking.",
    category: "AI growth strategy · Concept",
    tag: "Product Improvement",
    date: "2026",
    role: "Product strategy, research and prototyping",
    cover: "/projects/networking-copilot.jpg",
    coverAlt: "AI Networking Copilot cover: iPhone prototype showing a networking goal, a recommended person and an AI-drafted note",
    summary:
      "An AI-powered growth strategy for LinkedIn built around one North Star, meaningful networking interactions, with 3 A/B experiments and a clickable iPhone prototype live on the web.",
    tags: ["Growth", "AI UX", "Experimentation", "Live prototype"],
    tools: ["AI prototyping", "Vercel"],
    liveUrl: "https://networking-copilot-demo.vercel.app",
    liveLabel: "Try the iPhone prototype",
    links: [
      { label: "Live prototype", url: "https://networking-copilot-demo.vercel.app", kind: "live" },
      { label: "GitHub", url: "https://github.com/tanvisenjaliya/networking-copilot-demo", kind: "github" },
    ],
    atAGlance: [
      { value: "1", label: "North Star: meaningful networking interactions" },
      { value: "3", label: "A/B experiments with trust guardrails" },
      { value: "6", label: "step journey: goal → discover → connect → converse → follow-up → nurture" },
      { value: "6 mo", label: "product roadmap" },
    ],
    problemStatement:
      "LinkedIn has a huge member base, but much of the activity is passive scrolling: plenty of posts viewed, very few real conversations. People struggle to decide who to connect with, what to say and when to follow up, so networking quietly fades.",
    sections: [
      {
        id: "what-i-did",
        heading: "What I did",
        body:
          "I diagnosed LinkedIn's growth funnel, ran user research, designed an AI Networking Copilot and built a clickable iPhone prototype deployed on the web.",
      },
      {
        id: "the-solution",
        heading: "The solution: AI Networking Copilot",
        bullets: [
          "Goal-based onboarding, for example \"Switch to Product Management in 6 months\"",
          "AI people recommendations with a clear reason and relevance score for each person",
          "AI-drafted outreach notes that the user always reviews before sending",
          "Smart follow-up reminders with relationship-health tracking",
          "A premium tier with advanced ranking, outreach analytics and coaching",
        ],
      },
      {
        id: "experiments-metrics",
        heading: "Experiments and metrics",
        bullets: [
          "3 A/B experiments, each with guardrails for spam rate, user trust and AI-draft rejection",
          "A metric chain linking AI quality → meaningful interactions → retention → revenue",
          "A 6-month roadmap from MVP to the premium tier",
        ],
      },
      {
        id: "my-role",
        heading: "My role",
        body: "Product strategy, user research, growth diagnosis, experiment and metrics design, and prototyping with AI tools.",
      },
    ],
    note: "Concept project for learning purposes. Not affiliated with or endorsed by LinkedIn.",
  },

  // ───────────────────────────── 4. REDBUS GROUP TRIPS ─────────────────────────────
  {
    slug: "redbus-group-trips",
    title: "redBus Group Trips: PRD and Interactive Prototype",
    shortTitle: "redBus Group Trips",
    tagline: "Letting groups vote, pick seats in real time and split payments, without touching redBus's fast solo booking flow.",
    category: "PRD + prototype · Consumer travel",
    tag: "Product Improvement",
    date: "Aug 2026",
    role: "Product manager (PRD and prototype)",
    cover: "/projects/redbus-group-trips.jpg",
    coverAlt: "redBus Group Trips cover: a phone showing a group vote, a shared seat map and split payment status",
    summary:
      "An end-to-end PRD and clickable prototype for group bus booking on redBus: shared voting, a live-synced seat map and split payments, as an opt-in layer on top of the solo flow.",
    tags: ["PRD", "Consumer travel", "MoSCoW", "Live prototype"],
    tools: ["Lovable", "Notion"],
    liveUrl: "https://redbus-grp-book-demo.lovable.app",
    liveLabel: "Try the clickable prototype",
    links: [
      { label: "Live prototype", url: "https://redbus-grp-book-demo.lovable.app", kind: "live" },
      {
        label: "Read the PRD",
        url: "https://paper-aluminum-f3f.notion.site/Travel-Booking-App-Real-Time-Group-Trip-Coordination-832e783c9a5d4915ac3effb4a02ebe29",
        kind: "prd",
      },
    ],
    atAGlance: [
      { value: "< 2 min", label: "to book alone on redBus today" },
      { value: "30–45 min", label: "of WhatsApp back-and-forth to book as a group" },
      { value: "< 10 min", label: "target time-to-confirm for groups of up to 6" },
      { value: "0", label: "extra steps added to the solo booking flow" },
    ],
    problemStatement:
      "Group bus bookings happen off-platform today. One person searches alone, shares screenshots in a WhatsApp group, waits for replies, books seats for everyone and then chases payments. This leads to mismatched buses, scattered seats or two friends picking the same seat, and redBus can't see or fix any of it because it happens outside the app.",
    sections: [
      {
        id: "context",
        heading: "Context",
        body:
          "Built for the AI Product Management cohort at Product Space, in response to a prompt to design a PRD for real-time group trip coordination. I adapted it to redBus, India's largest online bus-ticketing platform, and scoped it to point-to-point group bus travel.",
      },
      {
        id: "users",
        heading: "Who it's for",
        bullets: [
          "The organiser: \"Rohan\", 22, an engineering student who travels home with 4–6 friends every semester break",
          "The participant: \"Priya\", 27, a working professional who gets added to wedding trips and weekend getaways",
        ],
      },
      {
        id: "the-solution",
        heading: "The solution",
        bullets: [
          "Group creation and invites by link or WhatsApp, without forcing anyone to sign up",
          "Shared trip proposals with group voting",
          "A live, synced seat map with seat holds, so two people can't pick the same seat",
          "Split payments, so no one has to front the money",
          "An opt-in layer: the solo booking flow, used by 85%+ of travellers, stays completely unchanged",
        ],
      },
      {
        id: "metrics",
        heading: "Success metrics (targets)",
        bullets: [
          "Primary: group booking conversion and median time-to-confirm under 10 minutes",
          "Business: group trips as a share of bookings, and seats per group transaction",
          "Guardrail: no drop in solo-flow conversion or page load time",
          "Scope prioritised with MoSCoW, with a phased rollout starting on high group-density routes",
        ],
      },
      {
        id: "prototype",
        heading: "The prototype",
        body:
          "My first project built with Lovable: a front-end-only demo, with no backend or real bookings, that simulates voting, live seat-hold sync and split-payment states, so the flow could be tested instead of just described.",
      },
    ],
  },

  // ───────────────────────────── 5. EMERGENT ─────────────────────────────
  {
    slug: "emergent",
    title: "Emergent: AI-Powered Product Feature Analysis",
    shortTitle: "Emergent analysis",
    tagline: "How Emergent turns a plain-English prompt into a working app, in hours instead of weeks.",
    category: "Product feature analysis",
    tag: "Product Feature Analysis",
    date: "2026",
    role: "Product analyst",
    cover: "/projects/emergent.jpg",
    coverAlt: "Emergent cover: 'Prompt → App on Emergent' with a prompt card turning into a live generated app",
    summary:
      "A product teardown of Emergent, an AI app builder, using JTBD, user journey mapping and an Opportunity Solution Tree to find where the experience can improve and how to measure it.",
    tags: ["Feature teardown", "JTBD", "Journey mapping", "AI products"],
    tools: ["JTBD", "Opportunity Solution Tree"],
    liveUrl: "",
    liveLabel: "",
    links: [
      {
        label: "Read the full analysis (PDF)",
        url: "https://new-tps-storage.s3.ap-south-1.amazonaws.com/projects/1796102558223-ia-1-product-feature-analysis-tanvi-senjaliya.pdf",
        kind: "pdf",
      },
    ],
    atAGlance: [
      { value: "Weeks → hours", label: "time from idea to a working app with Emergent" },
      { value: "5", label: "analysis frameworks applied" },
      { value: "5", label: "improvement opportunities identified" },
      { value: "5", label: "success metrics proposed" },
    ],
    problemStatement:
      "Building an app usually needs coding skills, developers, time and money, which blocks non-technical people who have good ideas. Emergent promises to turn a plain-English prompt into a working app with UI, backend, auth and deployment. I analysed how well it delivers on that promise.",
    sections: [
      {
        id: "approach",
        heading: "How I analysed it",
        bullets: ["User segmentation", "User flow", "Journey mapping", "Jobs-to-be-Done", "Opportunity Solution Tree"],
      },
      {
        id: "insights",
        heading: "Key insights",
        bullets: [
          "Lowering the technical barrier widens who can build software",
          "Faster creation makes it cheaper to validate ideas",
          "AI output still needs human review and control to be trusted",
        ],
      },
      {
        id: "opportunities",
        heading: "Improvement opportunities",
        bullets: [
          "Better prompt guidance for first-time users",
          "Clearer progress while the app is being generated",
          "Better error handling",
          "More transparency about what the AI generated and why",
          "A smoother flow for refining the app after the first version",
        ],
      },
      {
        id: "metrics",
        heading: "Proposed success metrics",
        bullets: [
          "Time to first working app",
          "Generation success rate",
          "Deployment rate",
          "Activation and retention",
          "Apps created per active user",
        ],
      },
      {
        id: "learning",
        heading: "What I learned",
        body: "An AI feature is only useful if it solves a real user problem. Speed matters, but trust, control and clarity decide whether people keep using it.",
      },
    ],
  },
];
