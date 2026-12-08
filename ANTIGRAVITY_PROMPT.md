# Build prompt for Antigravity

> Paste everything below the line into Antigravity's agent chat. Put `site.ts` in your project folder first (see the deploy guide, step 2).

---

Build my personal portfolio and digital resume website. I'm **Tanvi Senjaliya**, an AI Product professional moving into AI Product Manager roles. The site has to feel **interesting, eye-catching, innovative and interactive**, and it has to work **perfectly on mobile phones and laptops**.

All of my text already lives in `src/data/site.ts` (I've put this file in the project). **Do not hard-code any content in components.** Read everything from `site.ts`, so I can edit my content in one place. Any value that starts with `TODO` is a placeholder. Render it gracefully: hide the element, or show a subtle "coming soon" state. Never show the word "TODO" on the live site.

## 1. Tech stack

- **Next.js (latest, App Router) + TypeScript**, deployed on **Vercel**
- **Tailwind CSS** for styling, with CSS variables for the colour themes (section 3)
- **Framer Motion** for animations
- **next-themes** for the light/dark toggle
- **next/font**: **Space Grotesk** for headings, **Inter** for body text
- **lucide-react** for icons (no emoji as UI icons)
- **cmdk** for the command menu
- Contact form posts to **Web3Forms** (free) using the key in `process.env.NEXT_PUBLIC_WEB3FORMS_KEY`
- Add **@vercel/analytics** to the root layout
- Keep it static where possible: no database, no login

Set up the project in the current folder, run it locally with `npm run dev`, and fix all build and lint errors before you finish. `npm run build` must pass.

## 2. Mobile-first and responsive (top priority)

Design for a **375px-wide phone first**, then scale up. Test every section at **360, 390, 768, 1024, 1280 and 1440px** widths.

- **No horizontal scrolling** at any width. Long words, URLs and tables must wrap or scroll inside their own box.
- **Touch targets at least 44×44px.** Buttons and links must have enough spacing so fingers don't hit the wrong one.
- **Navigation:**
  - On laptops: a sticky top bar with the logo, section links, theme toggle, a ⌘K hint and a "Resume" download button
  - On phones: the logo, theme toggle and a hamburger that opens a full-screen menu with large tap targets. Close it on link tap, on Escape and with a visible close button. Lock background scroll while it's open.
- **Nothing important depends on hover.** Every hover effect on laptops needs a tap equivalent on phones. For example, project cards expand on tap.
- **Type scales with the screen.** Use `clamp()` for headings. Body text is at least 16px on phones, with line-height around 1.6 and a comfortable line length (max ~70 characters) on large screens.
- **Layouts reflow.** Multi-column grids become a single column on phones. The timeline goes vertical on phones and can be horizontal on desktop.
- **Respect safe areas** on notched iPhones (`viewport-fit=cover`, `env(safe-area-inset-*)`).
- **Fast on mobile data:** optimise images with `next/image`, lazy-load below-the-fold content, and avoid heavy libraries. Target **Lighthouse 90+** on mobile for Performance, Accessibility, Best Practices and SEO.

## 3. Colour themes (light and dark)

The site **opens in light mode by default** and also follows the visitor's system setting if they have chosen dark. A sun/moon toggle switches between them, and the choice is remembered. Define the colours below as CSS variables and use only these. The violet accent and the "TS" logo stay the same in both modes, so it always feels like one brand.

**Light mode: "Lavender and lime"**
| Token | Hex | Use |
|---|---|---|
| `--bg` | `#FBFAFF` | Page background |
| `--surface` | `#FFFFFF` | Cards |
| `--surface-2` | `#F4F0FF` | Alternate section background |
| `--text` | `#1E1B3A` | Main text |
| `--text-muted` | `#4B4670` | Secondary text |
| `--border` | `#E7E1F7` | Hairlines and card borders |
| `--primary` | `#7C3AED` | Violet: links, highlights, key buttons |
| `--primary-soft` | `#EDE4FF` | Violet tint for chips and stat cards |
| `--primary-ink` | `#5B21B6` | Text on violet tints |
| `--accent` | `#A3E635` | Lime: small highlights and fills only |
| `--accent-soft` | `#ECFCCB` | Lime tint for chips |
| `--accent-ink` | `#3F6212` | Text on lime tints |

**Dark mode: "Midnight aurora"**
| Token | Hex | Use |
|---|---|---|
| `--bg` | `#0B1020` | Page background |
| `--surface` | `#151B33` | Cards |
| `--surface-2` | `#1C2342` | Alternate section background |
| `--text` | `#E6E8F2` | Main text |
| `--text-muted` | `#9AA3C7` | Secondary text |
| `--border` | `#232B4D` | Hairlines and card borders |
| `--primary` | `#8B5CF6` | Violet fills and buttons |
| `--primary-bright` | `#A78BFA` | Violet used as text on dark |
| `--primary-soft` | `#2A2357` | Violet tint |
| `--primary-ink` | `#C4B5FD` | Text on violet tints |
| `--accent` | `#22D3EE` | Cyan: small highlights |
| `--accent-soft` | `#0E3440` | Cyan tint |
| `--accent-ink` | `#67E8F9` | Text on cyan tints |

Rules:
- **Never use lime (`#A3E635`) as text on a light background**; it fails contrast. Use it only as a fill with `--accent-ink` text on top, or for small decorative marks.
- All text must meet **WCAG AA contrast** (4.5:1 for body text) in both modes.
- Use subtle effects only: a soft violet glow behind the hero in dark mode is fine; avoid busy gradients everywhere.

## 4. Logo

Until I add a photo, use a **"TS" monogram**: a rounded square (radius about 25%), violet `--primary` fill, with "TS" in Space Grotesk in lime `#ECFCCB` (light mode) or `--bg` (dark mode). Use it in the nav, as the favicon (generate `icon.svg` and `apple-icon.png`) and in the Open Graph image. Build the hero so I can later replace the monogram with a photo just by setting `PROFILE_PHOTO` in `site.ts`.

## 5. Page structure

One main scrolling page (`/`) plus a second page (`/prd`). Sections in order:

### 5.1 Hero
- A small label ("AI Product Manager"), my name, a headline and a 2–3 line intro, all from `site.ts`
- A short typing or rotating line cycling through `ROTATING_ROLES`
- Buttons: **View case studies** (scrolls to projects), **Download resume** (the PDF at `RESUME_FILE`, opens in a new tab and downloads), and LinkedIn, GitHub and email icon buttons
- The **view-mode toggle** (section 6) sits here, clearly visible
- On phones: a stacked layout with the monogram or photo on top and full-width buttons

### 5.2 Impact numbers
Four stat cards from `STATS` with **numbers that count up** when they scroll into view (only once, and instantly if the visitor prefers reduced motion). Two columns on phones, four on laptops.

### 5.3 Before → After (Cognizant transformation)
An interactive section built from `TRANSFORMATIONS`. Each item shows **Before** (manual pain) and **After** (automated result), with a big metric. On laptops: a horizontal row of cards, or a draggable before/after slider. On phones: swipeable cards (CSS scroll-snap) with dots, plus a "Show all" button that stacks them. Add a short intro line from `COGNIZANT_SUMMARY`.

### 5.4 Product case studies
Cards from `PROJECTS`. Each card shows the title, one-line pitch, tags, role, date and links. **Tap or click to expand** into four steps: **Problem → Insight → Solution → Impact**, shown as a small animated stepper. Also show "Key decisions" and "What I'd do next". Links with a `TODO` value stay hidden. If a project has `metricsAreTargets: true`, label its metrics "Target" so nothing overclaims.

### 5.5 Experience timeline
An **interactive vertical timeline** from `TIMELINE` (Wipro → MBA → Cognizant → AI PM path). Each item animates in on scroll and expands to show highlights. On laptops it can be horizontal or alternating; on phones it's a simple vertical line.

### 5.6 Skills and toolkit
Grouped chips from `SKILLS` (Product, AI and data, Tools). Make it interactive: clicking a skill highlights the projects or roles that used it (use the `usedIn` field).

### 5.7 Certifications and awards
Cards from `CERTIFICATIONS`. Show the award with a small trophy icon.

### 5.8 Education
From `EDUCATION`.

### 5.9 Placeholder sections (hidden for now)
Build these components but **don't render them** while their data in `site.ts` is empty or `TODO`:
- **My story** (`MY_STORY`)
- **Beyond work** (`BEYOND_WORK`): 4–6 small cards with icons
- **Recommendations** (`TESTIMONIALS`)
- **Ask Tanvi** AI chat (`ASK_TANVI_ENABLED = false`). Just leave a clear spot in the layout and a comment in the code. Don't build the chat yet.

### 5.10 Contact
A form with Name, Email and Message, and a hidden honeypot field for spam. It posts to Web3Forms with the access key from the environment variable. Show inline validation errors, a loading state, and a success or error message. If the key is missing, hide the form and show my email and LinkedIn instead. Also show my email with a copy button and the LinkedIn link.

### 5.11 Footer
"© {current year} Tanvi Senjaliya", social icons, "Built with Next.js, deployed on Vercel" and a link to `/prd`.

## 6. Interactive features

1. **View-mode toggle: "Recruiter view" and "Deep dive".** A segmented control in the hero and nav. **Recruiter view** (the default) shows the 30-second version: hero, impact numbers, project cards collapsed, the timeline with one line per role, and the contact section. **Deep dive** shows everything expanded: full case-study steps, all transformation cards and the full timeline highlights. Animate the change smoothly and remember the choice. On phones, keep it reachable (in the hero and inside the mobile menu).
2. **"Read me as a PRD"** at `/prd`: my resume written as a product requirements document, built from `PRD_VIEW`. Sections: Product overview, Problem it solves, Target users (hiring managers), Core features (my skills), Success metrics (my achievements), Roadmap (what I'm learning next) and Changelog (my career). Make it look like a real spec doc: a monospace label for "Version 5.0", a status pill, and a sticky table of contents on laptops that becomes a dropdown on phones. Link to it from the nav and footer.
3. **⌘K command menu** (Ctrl+K on Windows): quick jumps to sections, a theme switch, view-mode switch, "Download resume", "Copy email" and "Open LinkedIn". On phones there's no keyboard shortcut, so add a small search icon button in the nav that opens the same menu.
4. **Scroll animations:** gentle fade/slide-in for sections and a thin scroll-progress bar at the top. Keep them subtle and fast (200–400ms).
5. **Theme toggle** with a smooth transition and no flash of the wrong theme on load.

## 7. Accessibility and UX

- Use semantic HTML (`header`, `nav`, `main`, `section`, `footer`), one `h1` and a logical heading order
- A "Skip to content" link
- Full keyboard navigation with a visible focus ring (violet) on every interactive element
- `aria-expanded` on expandable cards and the menu, and `aria-label` on icon-only buttons
- **Respect `prefers-reduced-motion`:** turn off counters, parallax and large motion
- Alt text on all images
- Clear empty, loading and error states on the contact form

## 8. SEO and sharing

- `<title>`: "Tanvi Senjaliya · AI Product Manager"; meta description from `META_DESCRIPTION`
- An Open Graph image (1200×630) with the monogram, my name and my headline in the light theme, generated with Next.js `opengraph-image`
- `sitemap.xml`, `robots.txt`, a canonical URL from `SITE_URL`, and `theme-color` meta tags for both modes

## 9. Files and structure

```
src/
  app/            (layout, page, /prd page, opengraph-image, icon)
  components/     (one file per section + shared UI)
  data/site.ts    (ALL content; already provided)
  styles/         (globals.css with the theme variables)
public/
  resume/Tanvi_Senjaliya_Resume.pdf   (I'll add this file)
```

Add a short `README.md` explaining how to run the site locally and how to edit content in `src/data/site.ts`.

## 10. When you're done

1. Run `npm run build` and fix every error.
2. Open the site in the browser and check it at mobile (375px) and laptop (1440px) widths, in both light and dark mode. Fix any overflow, overlap or contrast problem you find.
3. Give me a short summary of what you built and anything I need to fill in.
