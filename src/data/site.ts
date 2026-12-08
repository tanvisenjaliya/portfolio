/**
 * ALL website content lives in this file.
 * Edit text here; the website updates automatically.
 *
 * Any value starting with "TODO" is a placeholder. The site hides it
 * until you replace it with real content.
 */

// ─────────────────────────────────────────────
// BASICS
// ─────────────────────────────────────────────
export const NAME = "Tanvi Senjaliya";
export const FIRST_NAME = "Tanvi";
export const INITIALS = "TS";
export const ROLE_LABEL = "AI Product Manager";
export const LOCATION = "Bengaluru, India";
export const AVAILABILITY_LABEL = "Open to AI PM roles";

export const HERO_HIGHLIGHTS = [
  { icon: "route", text: "Engineer → MBA → AI PM" },
  { icon: "award", text: "AI-First PM Fellowship · Product Space" },
  { icon: "graduation-cap", text: "MBA, Data Science" },
];

export const HEADLINE = "I turn messy business problems into AI products people actually use.";

export const INTRO =
  "AI product professional with 5+ years across data, automation and Generative AI. At Cognizant I own solutions end to end, from gathering requirements and aligning stakeholders to shipping and driving adoption. Now I'm bringing that to AI Product Management.";

export const ROTATING_ROLES = [
  "AI Product Manager",
  "Product discovery nerd",
  "0 → 1 prototype builder",
  "Data-to-decisions translator",
];

export const META_DESCRIPTION =
  "Tanvi Senjaliya: AI product professional with 5+ years in data, automation and Generative AI. Case studies, impact and resume.";

export const SITE_URL = "https://tanvisenjaliya.vercel.app"; // update if Vercel gives you a different address

export const RESUME_FILE = "/resume/Tanvi_Senjaliya_Resume.pdf";

// Set to an image path (e.g. "/images/tanvi.jpg") to replace the TS monogram with a photo.
export const PROFILE_PHOTO = "TODO: add photo path";

export const CONTACT_EMAIL = "tanvisenjaliya24@gmail.com";

export const SOCIAL_LINKS = [
  { label: "LinkedIn", url: "https://linkedin.com/in/tanvisenjaliya", icon: "linkedin" },
  { label: "GitHub", url: "https://github.com/tanvisenjaliya", icon: "github" },
  { label: "Email", url: `mailto:${CONTACT_EMAIL}`, icon: "mail" },
];

// ─────────────────────────────────────────────
// IMPACT NUMBERS (count-up stat cards)
// ─────────────────────────────────────────────
export const STATS = [
  { value: 5, suffix: "+", label: "years across data, automation and GenAI" },
  { value: 85, suffix: "%", label: "faster recurring finance reporting" },
  { value: 30, suffix: " min", label: "down from a 4–5 day manual process" },
  { value: 15, suffix: "+", label: "stakeholders using my dashboards weekly" },
];

// ─────────────────────────────────────────────
// COGNIZANT: BEFORE → AFTER
// ─────────────────────────────────────────────
export const COGNIZANT_SUMMARY =
  "Over 3.5+ years at Cognizant, I've turned manual, time-consuming operations into streamlined, automated and scalable workflows. My approach has shifted from executing recurring tasks to spotting inefficiencies, designing practical solutions and building repeatable processes.";

export const TRANSFORMATIONS = [
  {
    short: "Ops reporting",
    area: "Operations reporting",
    before: "4–5 days of manual consolidation and checks every cycle",
    after: "Python automation delivers it in about 30 minutes",
    metric: "4–5 days → ~30 min",
    tools: ["Python", "Excel"],
  },
  {
    short: "Finance reports",
    area: "Finance reporting (revenue, SG&A, cloud P&L forecasting)",
    before: "6 recurring reports built by hand with repeated data pulls",
    after: "Reusable Python workflows with standard structures",
    metric: "~85% faster · 12–14 hrs saved a month",
    tools: ["Python", "Excel"],
  },
  {
    short: "Sales pipeline",
    area: "Sales pipeline reviews",
    before: "Raw pipeline data that leadership had to interpret themselves",
    after: "Decision-ready Power BI dashboards for weekly reviews",
    metric: "15+ stakeholders adopted",
    tools: ["Power BI", "SQL"],
  },
  {
    short: "Headcount tracking",
    area: "Headcount and operational tracking",
    before: "Repetitive consolidation and manual validation",
    after: "Standardised reports with automated data reconciliation",
    metric: "Less manual work, more consistency",
    tools: ["Python", "Excel"],
  },
  {
    short: "Monitoring",
    area: "Monitoring and communications",
    before: "Someone checking folders and sending reminders by hand",
    after: "Power Automate flows for file alerts and scheduled updates",
    metric: "No more manual monitoring",
    tools: ["Power Automate"],
  },
  {
    short: "Billing",
    area: "Invoicing and billing",
    before: "Scattered follow-ups across finance, resourcing and delivery",
    after: "Structured milestone tracking, validation and coordinated follow-ups",
    metric: "6+ stakeholders aligned without direct authority",
    tools: ["Excel", "Process design"],
  },
];

// ─────────────────────────────────────────────
// EXPERIENCE TIMELINE
// ─────────────────────────────────────────────
export const TIMELINE = [
  {
    id: "wipro",
    period: "Sep 2019 – Sep 2021",
    title: "Project Engineer",
    org: "Wipro Technologies",
    place: "Pune",
    oneLiner: "Developer on an internal AI solutions project, working in Agile sprints with onsite teams.",
    highlights: [
      "Built ensemble models and presented insights through data visualisation",
      "Contributed to deployment discussions and sprint planning for AI projects",
      "Analysed test results, logged defects and verified documentation for Telefónica SA",
    ],
  },
  {
    id: "mba",
    period: "2021 – 2023",
    title: "MBA, Data Science and Data Analytics",
    org: "Symbiosis Centre for Information Technology",
    place: "Pune",
    oneLiner: "Moved from building models to understanding the business decisions they serve.",
    highlights: [
      "Best Presentation Award at RTASCE-2021 for ML-based security and privacy in healthcare cloud",
    ],
  },
  {
    id: "mactores",
    period: "Apr 2022 – Jul 2022",
    title: "Data Engineer Intern",
    org: "Mactores",
    place: "Mumbai",
    badge: "Internship · during MBA",
    oneLiner: "Built data products with business and data teams, and cut a client's ETL migration from months to weeks.",
    highlights: [
      "Worked with business leads, analysts and data scientists to understand the business domain and turn their needs into data products for better decision-making",
      "On the BladeBridge internal ETL project, designed a custom script that generates configuration files for the source technology and translates them into the target technology",
      "Reduced the client's migration time from months to weeks",
    ],
  },
  {
    id: "cognizant",
    period: "May 2023 – Present",
    title: "Associate",
    org: "Cognizant",
    place: "Bengaluru",
    oneLiner: "Own automation and reporting solutions end to end, from requirements to adoption.",
    highlights: [
      "Automated 6 recurring finance reports: ~85% faster, saving 12–14 hours a month",
      "Shipped Power BI pipeline dashboards adopted by 15+ stakeholders",
      "Scoped and pitched a GenAI reporting product: 7 source files, 40 validated metrics, 4–5 days → under 30 minutes",
      "Diagnosed week-over-week pipeline swings; findings informed monthly forecasts",
      "Aligned 6+ stakeholders on billing cycles without direct authority",
    ],
  },
  {
    id: "product-space",
    period: "2026",
    title: "AI-First Product Management Fellowship",
    org: "Product Space",
    place: "Online",
    oneLiner: "Hands-on AI product work: user research, PRDs, prioritisation, growth experiments and 0 → 1 prototypes.",
    highlights: ["PRDs, user research, prioritisation, success metrics and 0 → 1 prototyping"],
  },
  {
    id: "next",
    period: "Next",
    title: "AI Product Manager",
    org: "Your team?",
    place: "Bengaluru or remote",
    oneLiner: "Looking for AI PM, Technical PM or Associate PM roles on teams building GenAI or data products.",
    highlights: [],
  },
];

// ─────────────────────────────────────────────
// SKILLS (usedIn links a skill to project/timeline ids)
// ─────────────────────────────────────────────
export const SKILLS = {
  Product: [
    { name: "PRDs", usedIn: ["redbus-group-trips", "renoplanner"] },
    { name: "User research", usedIn: ["chartglance", "renoplanner", "networking-copilot"] },
    { name: "Personas", usedIn: ["redbus-group-trips", "renoplanner"] },
    { name: "Jobs-to-be-Done", usedIn: ["renoplanner", "emergent"] },
    { name: "Opportunity Solution Tree", usedIn: ["renoplanner", "emergent"] },
    { name: "MoSCoW prioritisation", usedIn: ["redbus-group-trips"] },
    { name: "Success metrics", usedIn: ["redbus-group-trips", "renoplanner", "chartglance", "networking-copilot", "emergent"] },
    { name: "Stakeholder management", usedIn: ["cognizant"] },
    { name: "Agile / Scrum", usedIn: ["wipro", "cognizant"] },
  ],
  "AI and data": [
    { name: "LLMs and Generative AI", usedIn: ["chartglance", "renoplanner", "cognizant", "networking-copilot"] },
    { name: "Prompt engineering", usedIn: ["chartglance", "renoplanner", "networking-copilot"] },
    { name: "NLP", usedIn: ["chartglance"] },
    { name: "TensorFlow", usedIn: ["wipro"] },
    { name: "PyTorch", usedIn: [] },
    { name: "Scikit-learn", usedIn: ["wipro"] },
  ],
  Tools: [
    { name: "Python", usedIn: ["cognizant", "wipro"] },
    { name: "SQL", usedIn: ["cognizant"] },
    { name: "ETL / data pipelines", usedIn: ["mactores"] },
    { name: "PySpark", usedIn: [] },
    { name: "Power BI", usedIn: ["cognizant"] },
    { name: "Power Automate", usedIn: ["cognizant"] },
    { name: "Tableau", usedIn: [] },
    { name: "Advanced Excel", usedIn: ["cognizant"] },
    { name: "Supabase", usedIn: ["renoplanner"] },
    { name: "Replit", usedIn: ["renoplanner"] },
    { name: "Lovable", usedIn: ["redbus-group-trips"] },
  ],
};

// ─────────────────────────────────────────────
// CERTIFICATIONS AND AWARDS
// ─────────────────────────────────────────────
export const CERTIFICATIONS = [
  { title: "AI-First Product Management Fellowship Program", issuer: "Product Space", year: "2026", type: "certification" },
  { title: "Google Associate Data Practitioner", issuer: "Google Cloud", year: "2025", type: "certification" },
  { title: "Google Cloud Digital Leader", issuer: "Google Cloud", year: "2024", type: "certification" },
  {
    title: "Best Presentation Award",
    issuer: "RTASCE-2021, VIT Bhopal with IIT ISM Dhanbad",
    year: "2021",
    type: "award",
    note: "Enhancing Security and Privacy in Healthcare Cloud Infrastructure using Advanced ML",
  },
];

// ─────────────────────────────────────────────
// EDUCATION
// ─────────────────────────────────────────────
export const EDUCATION = [
  { degree: "MBA, Data Science and Data Analytics", school: "Symbiosis Centre for Information Technology, Pune", years: "2021 – 2023" },
  { degree: "BE, Computer Science and Engineering", school: "ITM SLS Baroda University", years: "2015 – 2019" },
];

// ─────────────────────────────────────────────
// "READ ME AS A PRD" PAGE (/prd)
// ─────────────────────────────────────────────
export const PRD_VIEW = {
  version: "Tanvi v5.0",
  status: "Open to opportunities",
  lastUpdated: "Dec 2026",
  overview:
    "An AI product professional who combines 5+ years of data and automation delivery with hands-on product discovery and 0 → 1 AI prototyping.",
  problem:
    "AI teams need PMs who understand both the user's problem and what the model can realistically do. Many candidates have only one side.",
  targetUsers: [
    "Hiring managers building GenAI or data products",
    "Teams that need someone to bridge business stakeholders and engineers",
  ],
  coreFeatures: [
    { name: "Product discovery", detail: "User research, JTBD and Opportunity Solution Trees (ChartGlance, RenoPlanner)" },
    { name: "Clear specs", detail: "End-to-end PRDs with personas, MoSCoW and rollout plans (redBus Group Trips)" },
    { name: "Ships prototypes", detail: "Live AI prototypes with Gemini, Supabase, Replit, Lovable and Vercel" },
    { name: "Data fluency", detail: "Python, SQL, Power BI: can validate ideas with real numbers" },
    { name: "Stakeholder alignment", detail: "Aligns finance, delivery and leadership without direct authority" },
  ],
  successMetrics: [
    "~85% faster recurring reporting, 12–14 hours saved a month",
    "4–5 day manual process → about 30 minutes",
    "Dashboards adopted by 15+ stakeholders",
    "5 product case studies in 2026, with live AI prototypes",
  ],
  roadmap: [
    "Now: AI PM, Technical PM or Associate PM role",
    "Learning: LLM evaluation, agentic workflows, AI product metrics",
    "Next: TODO add what you're learning next",
  ],
  changelog: [
    { version: "v1.0", date: "2019", note: "Launched as Project Engineer at Wipro" },
    { version: "v2.0", date: "2021", note: "Major upgrade: MBA in Data Science and Analytics" },
    { version: "v2.5", date: "2022", note: "Data Engineer Intern at Mactores (ETL automation)" },
    { version: "v3.0", date: "2023", note: "Joined Cognizant; automation and reporting ownership" },
    { version: "v4.0", date: "2026", note: "AI-First PM Fellowship; built ChartGlance, RenoPlanner, AI Networking Copilot and more" },
    { version: "v5.0", date: "Now", note: "Ready for an AI Product Manager role" },
  ],
};

// ─────────────────────────────────────────────
// PLACEHOLDERS: hidden until filled in
// ─────────────────────────────────────────────
export const MY_STORY = "TODO: why you're moving into AI product management (2–3 short paragraphs)";

export const BEYOND_WORK: { icon: string; title: string; text: string }[] = [
  // { icon: "book-open", title: "Reading", text: "..." },
];

export const TESTIMONIALS: { quote: string; name: string; role: string }[] = [
  // { quote: "...", name: "...", role: "..." },
];

export const ASK_TANVI_ENABLED = false;
