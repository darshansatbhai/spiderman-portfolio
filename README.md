# Darshan Satbhai — Spider-Man Portfolio

A comic-inspired portfolio of Darshan Satbhai, a Flutter & React developer from Ahmedabad, India. The site uses a red Spider-Man theme with animated page transitions, server-rendered pages, file-based content, and a private admin area.

Live site: https://darshan-spiderman-portfolio.vercel.app/

## Tech Stack

**Core:** Next.js 16 · React 19 · TypeScript
**Animation:** GSAP · Framer Motion · Lenis
**3D and effects:** Three.js · OGL
**Styling:** Tailwind CSS 4 · CSS modules
**Content:** JSON files in `data/` (validated with Zod)
**Admin:** Password login (`ADMIN_PASSWORD` + `SESSION_SECRET`) · optional Cloudinary uploads · optional MongoDB

## Getting Started

```bash
git clone https://github.com/darshansatbhai/spiderman-portfolio.git
cd spiderman-portfolio
npm install
npm run dev
```

Open http://127.0.0.1:3000 in the browser.

### Scripts

| Command             | What it does                     |
| ------------------- | -------------------------------- |
| `npm run dev`       | Start the dev server             |
| `npm run build`     | Build for production             |
| `npm run start`     | Start the production server      |
| `npm run lint`      | Run ESLint                       |
| `npm run typecheck` | Run TypeScript checks            |
| `npm run seed`      | Create missing starter JSON files |
| `npm run test:seo`  | Run SEO unit tests               |
| `npm run test:auth` | Run admin auth tests             |

### Environment Variables

```bash
cp .env.example .env
```

Fill in `.env`:

- `ADMIN_PASSWORD` — password for `/secret-admin/login`. Login stays disabled when it is empty.
- `SESSION_SECRET` — random string of at least 32 characters. Signs admin cookies.
- `ADMIN_EMAIL` — optional label for the admin session.
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` — optional, for image uploads from the admin panel. Keep the secret server-only.
- `MONGODB_URI`, `MONGODB_DB_NAME` — optional, for admin edits that persist on Vercel. Without it, JSON files work on a local disk only.

Never prefix `ADMIN_PASSWORD` or `SESSION_SECRET` with `NEXT_PUBLIC_`.

## Project Structure

```
spiderman-portfolio/
├─ app/                 # Routes and pages (home, about, projects, hackathons, hackshastra, contact, secret-admin)
├─ components/          # UI, animation and admin components
├─ data/                # Content files (profile, projects, experiences, social links, site settings)
├─ lib/                 # Site config, content helpers, validators and auth
├─ public/              # Static files (icons, images, social previews)
├─ scripts/             # Tests, seed and audit scripts
├─ docs/                # Notes and reports
├─ next.config.ts       # Redirects, headers and image settings
├─ vercel.json          # Vercel deploy config
└─ package.json
```

Routes: `/`, `/about`, `/projects`, `/hackathons`, `/hackshastra`, `/contact`. Admin area: `/secret-admin` (excluded from search engines).

## Features

- Red Spider-Man comic theme with original CSS and SVG art
- Animated page transitions
- Server-rendered pages for search engines
- File-based content with Zod validation
- Private admin panel for content edits
- Optional Cloudinary image uploads
- SEO: sitemap, robots, `llms.txt`, JSON-LD, social cards
- GitHub contribution city

## Deployment

The site deploys to Vercel from the `main` branch. On Vercel, add `ADMIN_PASSWORD`, `SESSION_SECRET` and (for persistent admin edits) `MONGODB_URI` in Project Settings → Environment Variables. Without MongoDB, the public site works and admin login is off.

---

Built with AI-augmented workflows and a lot of caffeine.
