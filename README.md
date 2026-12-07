# Archi Shaw · Portfolio

The personal portfolio of **Archi Shaw**, a full-stack and AI developer. It presents selected projects (multi-tenant SaaS, GenAI and NLP systems), skills and contact details in a minimal dark-violet design with restrained, accessible motion.

> **Live site:** not deployed yet. See [Deployment](#deployment).

![Home page](docs/screenshots/home.png)

| Projects | Mobile |
| --- | --- |
| ![Projects page](docs/screenshots/projects.png) | ![Home page on mobile](docs/screenshots/mobile-home.png) ![Projects page on mobile](docs/screenshots/mobile-projects.png) |

## Features

- **Data-driven projects.** Every card renders from one typed file, [`app/lib/project.ts`](app/lib/project.ts). Each card shows a real screenshot or a quiet placeholder, its tech stack, a GitHub link and a Live Demo slot. Setting `liveDemoUrl` turns "Deployment coming soon" into a working link without touching any markup.
- **Featured project treatment.** ResolveX Pro spans the full row and gets a one-time violet light that travels around its border.
- **Motion system.** Scroll-triggered reveals play once, cards that enter together are staggered, and real screenshots unveil top-down. Hover effects only apply to mouse users. It is built with CSS and a single `IntersectionObserver`, with no animation library.
- **Accessible by default.** Skip link, one `h1` per page, labelled form fields, visible focus rings, descriptive alt text, and full `prefers-reduced-motion` support: content appears instantly with no movement.
- **Contact without a backend.** The form opens the visitor's email app with the message filled in (`mailto:`), so there is no server or third-party form service.
- **SEO and sharing.** Per-page titles and descriptions, Open Graph and Twitter cards, a share image generated at build time, an SVG favicon and an Apple touch icon.
- **Static output.** Every route is prerendered at build time.

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack) |
| UI | React 19, TypeScript 5 |
| Styling | Tailwind CSS 4, plus a small hand-written motion stylesheet |
| Icons | react-icons |
| Images | `next/image` (responsive sizes, lazy loading); `next/og` for the share image and Apple icon |
| Fonts | Geist and Geist Mono via `next/font` (self-hosted, no layout shift) |
| Quality | ESLint 9 (`eslint-config-next`), `tsc --noEmit` |

## Architecture

```mermaid
flowchart TD
    L["app/layout.tsx<br/>metadata · fonts · skip link · Cursor · Footer"] --> H["/ (app/page.tsx)<br/>Hero · About · Skills"]
    L --> P["/projects<br/>ProjectCard grid"]
    L --> C["/contact<br/>ContactForm (mailto)"]
    P --> PC["ProjectCard"] --> PP["ProjectPreview"] & PA["ProjectActions"]
    H & P --> R["RevealGroup<br/>(IntersectionObserver)"]
    D1[("lib/project.ts")] --> P
    D2[("lib/skills.ts")] --> H
    D3[("lib/site.ts")] --> L & H & C
```

Content lives in three data files and the components only render it:

| File | What it holds |
| --- | --- |
| [`app/lib/site.ts`](app/lib/site.ts) | Name, role, headline, GitHub, LinkedIn, email, and an optional resume URL |
| [`app/lib/project.ts`](app/lib/project.ts) | Projects: description, screenshot, tech, GitHub URL, `liveDemoUrl`, status |
| [`app/lib/skills.ts`](app/lib/skills.ts) | Skill groups shown on the home page |

## Project structure

```text
app/
├── layout.tsx              # Root layout, site-wide metadata, skip link, footer
├── page.tsx                # Home: hero, about, skills
├── projects/page.tsx       # Projects grid
├── contact/
│   ├── page.tsx            # Contact page (server component, metadata)
│   └── ContactForm.tsx     # Client form that composes a mailto: link
├── not-found.tsx           # Themed 404
├── icon.svg                # Favicon
├── apple-icon.tsx          # Apple touch icon (generated at build time)
├── opengraph-image.tsx     # Social share image (generated at build time)
├── globals.css             # Tailwind import and hero animations
├── component/
│   ├── Navbar.tsx  Footer.tsx  Cursor.tsx
│   ├── motion/             # RevealGroup.tsx + motion.css
│   └── projects/           # ProjectCard, ProjectPreview, ProjectActions
└── lib/                    # site.ts, project.ts, skills.ts
public/
├── pic.png                 # Profile picture
└── projects/               # Project screenshots
docs/screenshots/           # README images
```

## Getting started

Requires **Node.js 20.9 or newer** and npm.

```bash
git clone https://github.com/Archi-shaw/portfolio-site.git
cd portfolio-site
npm install
npm run dev
```

Open http://localhost:3000.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build |
| `npm run start` | Serve the production build (after `build`) |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run the TypeScript compiler without emitting files |

## Updating content

- **Add a deployment link:** set `liveDemoUrl` for that project in `app/lib/project.ts`, and set `status` to `"Live"` if you like.
- **Add a screenshot:** put the image in `public/projects/` and set the project's `image` (`src` and `alt`).
- **Add a resume:** put the PDF in `public/` (for example `public/resume.pdf`) and set `resumeUrl: "/resume.pdf"` in `app/lib/site.ts`. A Resume button appears in the hero.

## Environment variables

None are required.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | Absolute site URL for social-preview links, e.g. `https://example.com`. Only needed for a custom domain: on Vercel the production domain is used automatically. |

## Deployment

The site is a standard Next.js app, so Vercel detects everything and no `vercel.json` is needed. It fits the free **Hobby** plan: there is no backend, database or paid add-on.

1. Go to https://vercel.com/new and sign in with GitHub.
2. Import **`Archi-shaw/portfolio-site`**. If it isn't listed, choose *Adjust GitHub App Permissions* and give Vercel access to this repository.
3. Check the settings Vercel detects:
   - **Framework preset:** Next.js
   - **Root directory:** `./`
   - **Install command:** `npm install`
   - **Build command:** `npm run build`
   - **Output directory:** leave as default (Next.js)
   - **Environment variables:** none
4. Click **Deploy**. When it finishes, open the production URL and check the home, projects and contact pages.

After that, every push to `main` deploys to production, and every pull request gets its own preview URL.

## Performance and accessibility

- All routes are static; only the navbar, cursor, contact form and reveal observer run client-side JavaScript.
- Images go through `next/image` with explicit `sizes`. Only the first project screenshot loads eagerly.
- Animations change only `transform`, `opacity` and `clip-path`; the observer stops watching each element once it has been revealed.
- Hidden starting states apply only when JavaScript is available and motion is allowed. A CSS fallback reveals content if JavaScript is slow, so content is never stuck invisible.
- The custom cursor is mouse-only, stays hidden until the pointer moves, and stops trailing under reduced motion.
- Keyboard: a skip link, focus rings on every link and button, and `aria-current` on the active nav item.

## Author

**Archi Shaw**

- GitHub: [@Archi-shaw](https://github.com/Archi-shaw)
- LinkedIn: [archi-shaw-279a34277](https://www.linkedin.com/in/archi-shaw-279a34277/)
- Email: [archishaw2004@gmail.com](mailto:archishaw2004@gmail.com)
