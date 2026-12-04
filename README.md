# Youssef Hassan — Portfolio

Personal portfolio for Youssef Hassan, Data Science & AI student at Zewail City University of Science and Technology.

Built with React 18, TypeScript, Vite 5, Tailwind CSS 3 and Framer Motion 11. It is a fully static site with no backend, API keys or database.

## Requirements

- Node.js 18.18 or newer (20 LTS recommended)
- npm 9 or newer

## Local development

```bash
npm install
npm run dev        # http://localhost:5173
```

## Production build

```bash
npm run build      # type-checks, then writes the static site to dist/
npm run preview    # serves dist/ at http://localhost:4173
npm run typecheck  # TypeScript only
```

## Project structure

```
public/
  Youssef_Hassan_CV.pdf     Public CV (phone number and tel: link removed)
  og-image.png              1200x630 social sharing preview
  favicon.svg, favicon-32.png, apple-touch-icon.png
  robots.txt
  projects/                 Optional project images (see below)
src/
  content/portfolio.ts      ALL site content: profile, metrics, experience, projects, skills, certifications
  components/               Nav, Hero, Impact, About, Experience, Projects, ProjectVisual, CaseStudy, Expertise, Contact, Footer
  hooks/                    Active section tracking, scroll state, pointer lighting
  index.css                 Design tokens, type scale, buttons, focus, reduced-motion rules
index.html                  Meta tags, Open Graph, Person structured data
vite.config.ts              Build config and SITE_URL handling (canonical, sitemap)
vercel.json / netlify.toml  Hosting configuration
```

To change any text, figure or link, edit `src/content/portfolio.ts`.

## Deploy publicly

### Option A — Vercel

1. Push this folder to a new GitHub repository:
   ```bash
   git init && git add . && git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/s-youssefelsaid/portfolio.git
   git push -u origin main
   ```
2. Go to https://vercel.com/new, sign in with GitHub and import the repository.
3. Vercel detects Vite automatically (build: `npm run build`, output: `dist`). Click **Deploy**.
4. You get a public HTTPS URL such as `https://<project>.vercel.app`.

Without Git: `npm i -g vercel`, then run `vercel --prod` in this folder.

### Option B — Netlify

1. Import the GitHub repository at https://app.netlify.com/start. `netlify.toml` already sets the build command and the `dist` folder.
2. Or drag and drop: run `npm run build`, then drop the `dist/` folder onto https://app.netlify.com/drop.

### Live site

Production: https://youssef-hassan-ai.vercel.app (Vercel project `youssef-hassan`, deploys automatically on every push to `main`).
`SITE_URL` is set in `.env.production`. Change it there if the domain changes.

### After the first deploy: set the canonical URL

Social previews on LinkedIn need an absolute image URL, so set your final address once you know it:

- Vercel: Project Settings > Environment Variables > `SITE_URL` = `https://your-final-domain`
- Netlify: Site configuration > Environment variables > `SITE_URL` = `https://your-final-domain`

Redeploy. The build then adds `<link rel="canonical">`, `og:url`, absolute `og:image` / `twitter:image`, a `sitemap.xml`, and a `Sitemap:` line in `robots.txt`. Until `SITE_URL` is set, no domain is written anywhere.

Check the preview with https://www.linkedin.com/post-inspector/ after deploying.

## Adding the IoT project poster

The third project currently shows an architecture diagram. To show the poster instead:

1. Export the poster (WebP or PNG, around 1600 px wide) and save it as `public/projects/iot-poster.webp`.
2. In `src/content/portfolio.ts`, uncomment the `image:` line on the IoT project and set the real `width` and `height` in pixels.

The poster then appears on the project and in its case study, lazy-loaded.

## Notes

- Case studies open in an accessible dialog and have shareable URLs: `/?project=soc-simulator`, `/?project=deep-learning-nids`, `/?project=iot-anomaly-detection`. No server rewrites are needed.
- Motion follows the visitor's `prefers-reduced-motion` setting.
- Fonts (Space Grotesk, Inter, JetBrains Mono) are self-hosted via Fontsource. There are no external requests.
- Certifications show no verification links because no credential URLs were provided. Add them in `portfolio.ts` if you have them.
