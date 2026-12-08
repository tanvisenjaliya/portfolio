# Tanvi Senjaliya — Portfolio & Digital Resume

Personal portfolio and interactive digital resume for **Tanvi Senjaliya**, built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Optional contact form setup (Web3Forms)

To enable the contact form in the Contact section, create a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_WEB3FORMS_KEY=your_web3forms_access_key
```

When `NEXT_PUBLIC_WEB3FORMS_KEY` is omitted, the form stays hidden and visitors see your direct email (with one-click copy) and LinkedIn link instead.

## Editing content (`src/data/site.ts`)

All copy, links, metrics, case studies, timeline items, skills, certifications, education, and `/prd` spec content live in [`src/data/site.ts`](./src/data/site.ts).

- **Profile photo:** Update `PROFILE_PHOTO` (e.g. `"/images/tanvi.jpg"`) to replace the `TS` monogram in the hero.
- **Resume PDF:** Stored at `public/resume/Tanvi_Senjaliya_Resume.pdf` (configured via `RESUME_FILE`).
- **Placeholders:** Any string starting with `TODO` is automatically hidden on the live site. Fill in `MY_STORY`, `BEYOND_WORK`, `TESTIMONIALS`, or set `ASK_TANVI_ENABLED = true` when ready to surface those sections.

## Production build

```bash
npm run build
npm run start
```
