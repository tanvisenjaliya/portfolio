# Prompt 3: case-study pages (paste into Antigravity)

> **Before pasting:**
> 1. Ask the agent to commit a checkpoint: *"Commit everything with the message: Checkpoint before case-study pages"*.
> 2. Unzip **project-covers.zip** and put the `projects` folder inside your `public` folder, so you have `public/projects/chartglance.jpg` and the other four images.
> 3. Put **projects.ts** inside `src/data/`, next to `site.ts`.
>
> Then paste everything below the line.

---

Rebuild the **Product case studies** section and add a **dedicated page for each project**, like a portfolio where each card opens a full case study. **Keep everything else on the site exactly as it is** (hero, impact numbers, Before → After, timeline, skills, certifications, contact, the /prd page, colours, fonts and the theme toggle), except the small content fixes in section 5.

I've added two things:
- `src/data/projects.ts`: the full content for 5 case studies (the new single source for projects)
- `public/projects/`: 5 cover images (1600×900, 16:9): `chartglance.jpg`, `renoplanner.jpg`, `networking-copilot.jpg`, `redbus-group-trips.jpg`, `emergent.jpg`

Read all project content from `src/data/projects.ts`. Remove the old `PROJECTS` and `MORE_PROJECTS` from `site.ts` and update every import. As before, any value starting with `TODO` (and any empty `liveUrl`) must be hidden; never show "TODO" on the site.

## 1. Homepage: case-study grid (replaces the expandable cards)

- Remove the current expandable case-study cards, the Problem/Insight/Solution/Impact stepper and the "More projects" row.
- Keep the section heading and intro, but change the intro to: "Click any project to read the full case study."
- Show **all 5 projects in one flow, with no filter tabs**, in this order: ChartGlance, RenoPlanner, AI Networking Copilot, redBus Group Trips, Emergent.
- **Layout:** on desktop, the first project (ChartGlance) is a **featured card spanning the full width** (cover image on the left, text on the right), then the other 4 in a **2×2 grid**. On tablet, use 2 columns; on mobile, 1 column, with the featured card stacking like the others.
- **Each card:**
  - the cover image (16:9, rounded corners, `next/image` with proper `sizes`, lazy-loaded except the featured one)
  - category · date in small text
  - the title (`shortTitle` on cards)
  - `summary` clamped to 2 lines (3 on the featured card)
  - up to 3 tags
  - a "Read case study →" link, plus a small "Live" pill on cards that have a real `liveUrl`
- The **whole card is clickable** and links to `/projects/[slug]`. On hover (desktop only), lift the card slightly, zoom the image subtly (scale 1.03) and show a violet border. Use a visible focus ring for keyboard users.

## 2. New page: `/projects/[slug]`

Use `generateStaticParams` so all 5 pages are built statically. Each page has its own `<title>` ("ChartGlance · Tanvi Senjaliya"), meta description (from `summary`) and Open Graph image (the cover). Unknown slugs show a friendly 404 with a link back.

**Page layout, top to bottom** (text column about 720px wide; the cover and stats can go wider, up to the site container):

1. **Back link:** "← All case studies", going to `/#case-studies`.
2. **Header:** category pill · date, the full `title` as the `h1`, the `tagline` below in muted text, then a meta row with **Role**, **Timeline** (date) and **Tools** (chips).
3. **Cover image:** large, rounded, with a subtle border (priority loading).
4. **Try it banner,** only if `liveUrl` is a real URL: a highlighted strip with a sparkle icon, the text "Try the product right now", and a primary button using `liveLabel` that opens `liveUrl` in a new tab. Next to or under it, show the other `links` as secondary buttons with fitting icons (PRD → file-text, GitHub → github, PDF → file-down, deck → presentation, post → linkedin). If there's no live URL (Emergent), still show the secondary links in the same strip, with the text "Read the full analysis".
5. **At a glance:** the `atAGlance` stats as 4 cards (2×2 on mobile, 4 in a row on desktop). The value is large and violet, the label small below.
6. **Problem statement:** `h2` + paragraph.
7. **Sections:** each item in `sections` gets an `h2` (with `id` for anchor links), an optional paragraph and optional bullets. Use comfortable reading typography (17–18px, line-height about 1.7, generous spacing between sections, custom violet bullet markers).
8. **Note,** if present (Networking Copilot): a small bordered callout with an info icon.
9. **Next / previous project:** two cards at the bottom showing the cover thumbnail, short title and an arrow. It wraps around, so after Emergent comes ChartGlance.
10. **Closing CTA:** "Like this way of thinking? Let's talk." with buttons to `/#contact` and Download resume.

**On desktop (≥1200px),** add a slim sticky "On this page" list on the right side, linking to Problem statement and each section heading, and highlighting the current one while scrolling. Hide it below 1200px.

Keep the site's existing header, footer, theme toggle and light/dark colours on these pages. Everything must look right in both themes. The cover images are dark-styled, so they work in both.

## 3. Navigation and ⌘K menu

- The nav's "Case Studies" link must work from every page: on project pages and `/prd` it goes to `/#case-studies`.
- **⌘K menu on a project page:** NAVIGATE shows "Problem statement" and this page's section headings (scrolling to them), then the other 4 case studies (opening their pages), then "Back to portfolio". Keep THEME and ACTIONS unchanged.
- **⌘K menu on the homepage:** add a "Case studies" group listing the 5 projects, each opening its page. Keep everything else as it is now.
- `/prd` keeps its current menu.

## 4. Skills filter

Project ids are now the slugs: `chartglance`, `renoplanner`, `networking-copilot`, `redbus-group-trips` and `emergent`. Update `usedIn` in `SKILLS` (in `site.ts`) so the highlight still works, and make each highlighted project link to its page:
- `redbus` becomes `redbus-group-trips` everywhere
- **User research:** add `networking-copilot`
- **Jobs-to-be-Done:** add `emergent`
- **Opportunity Solution Tree:** add `emergent`
- **Success metrics:** add `networking-copilot` and `emergent`
- **LLMs and Generative AI:** add `networking-copilot`
- **Prompt engineering:** add `networking-copilot`

## 5. Small content fixes in `site.ts` (text only)

- **Education:** change "ITM Universe, Vadodara" to **"ITM SLS Baroda University"** (keep 2015 – 2019).
- **Fellowship name:**
  - In `CERTIFICATIONS`, change "AI Product Management Program" to **"AI-First Product Management Fellowship Program"** (Product Space, 2026).
  - In `TIMELINE`, the `product-space` item's title becomes **"AI-First Product Management Fellowship"**, and its `oneLiner` becomes "Hands-on AI product work: user research, PRDs, prioritisation, growth experiments and 0 → 1 prototypes."
- **PRD page (`PRD_VIEW`):**
  - In `changelog`, v4.0's note becomes "AI-First PM Fellowship; built ChartGlance, RenoPlanner, AI Networking Copilot and more".
  - In `successMetrics`, replace "3 AI product projects taken from problem to prototype in 2026" with "5 product case studies in 2026, with live AI prototypes".
  - In `coreFeatures`, update the "Ships prototypes" detail to "Live AI prototypes with Gemini, Supabase, Replit, Lovable and Vercel".
- Leave all other text unchanged.

## 6. Check before finishing

1. Run `npm run build` and fix every error. Confirm all 5 `/projects/...` pages are generated.
2. Check the homepage grid and all 5 project pages at **375px, 768px, 1024px and 1440px**, in light and dark mode:
   - no horizontal scrolling
   - images are sharp and not stretched
   - "Live" pills and Try it buttons appear only for ChartGlance, AI Networking Copilot and redBus (RenoPlanner's link is still TODO)
   - next/previous links work
   - the ⌘K menu matches each page
3. Confirm the rest of the homepage and the `/prd` page look exactly as before, apart from the text fixes in section 5.
4. Give me a short summary of the changes.
