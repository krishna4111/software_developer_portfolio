# Krishnamoorthy K — Developer Portfolio

Personal portfolio website for **Krishnamoorthy K**, a backend-focused Full Stack Developer specializing in Node.js, TypeScript, React, multi-tenant architectures, and production systems.

## Tech Stack

- **Framework:** Vite + React 18 + TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 + CSS variable theming (dark mode default + light toggle)
- **UI Primitives:** Radix UI (`Dialog`, `Tabs`, `Tooltip`, `Separator`) & shadcn-style components (`Button`, `Card`, `Badge`, `Tabs`, `Dialog`, `Tooltip`, `Separator`, `Sheet`)
- **Icons & Motion:** `lucide-react`, `framer-motion` (respects `prefers-reduced-motion`)
- **Code Quality:** ESLint + Prettier

## Local Setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Useful Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Run TypeScript project check (`tsc -b`) and build production assets to `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run ESLint across the codebase
- `npm run format` / `npm run format:check` — Format or check formatting with Prettier

## Editing Portfolio Content

All copy, links, metrics, experience bullets, projects, and architecture diagrams are stored in typed files under `src/data/` so you can update content without touching React components:

- **`src/data/stats.ts`** — Single source of truth for all headline metrics (`experienceYears`, `dashboardApiBefore`, `dashboardApiAfter`, `platformUsers`, `reminderIntervalMinutes`, `failoverCronWorkers`, `degreePeriod`, `degreeCgpa`). Changing a figure here updates Hero, About, Experience, Projects, and Engineering Practices automatically.
- **`src/data/profile.ts`** — Name, headline, location, About story, quick facts, education, social links, email, contact copy, and navigation links.
- **`src/data/skills.ts`** — Skill categories and badge items.
- **`src/data/experience.ts`** — Timeline entries, impact bullets, and internship certificate URLs (update the placeholder `certificateUrl` values with your verified links).
- **`src/data/projects.ts`** — Case-study cards, Problem/Approach/Result details, tech stack badges, GitHub links, and architecture diagram flows.
- **`src/data/practices.ts`** — Engineering practices cards.

### Resume PDF & Sitemap

1. Replace `public/resume.pdf` with your actual resume PDF file (keep the filename `resume.pdf` so the `/resume.pdf` download links work immediately).
2. Update the `<loc>` URL in `public/sitemap.xml` to match your deployed domain.

## Deploying to Vercel

1. Push this repository to GitHub (or GitLab / Bitbucket).
2. Import the repository in the [Vercel Dashboard](https://vercel.com/new).
3. Keep the auto-detected **Vite** preset:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. `vercel.json` is already included with security and asset-caching headers.
