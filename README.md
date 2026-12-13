# Altamash Ahmad · Portfolio

Personal portfolio of Altamash Ahmad, a full-stack software engineer working on API security and enterprise GenAI.

**Live site:** [altamashportfolio-inky.vercel.app](https://altamashportfolio-inky.vercel.app)

![Preview of the portfolio](public/og-image.jpg)

## What's inside

- **Hero** with a 3D globe (Three.js, loaded only when needed), a rotating headline and live GitHub stats
- **Experience, education and certificates**, with a link to verify each credential that has one
- **Projects** shown as animated SVG mockups, each linking to its source code
- **Skills** and a **contact form** (EmailJS; without it set up, the form opens the visitor's email app)
- **Dark and light themes**, and a **command menu** (⌘K / Ctrl+K) to jump to any section
- Resume download, link-preview image, sitemap and favicons

## Tech stack

React 18 · Vite 6 · Tailwind CSS 3 · Framer Motion · Three.js · React Icons · EmailJS · deployed on Vercel

## Project structure

```
src/
  pages/                Home, About (experience, education, certificates), Projects, Contact
  components/           Navbar, command menu, credentials, skills, footer, theme toggle
  components/fx/        Motion and 3D effects: globe, reveal, spotlight cards, rotating words
  components/visuals/   Animated mockup for each project
  data/                 All site content: profile, experience, certificates, projects, skills, contact
  contexts/             Dark / light theme
  utils/                GitHub stats
public/                 Resume PDF, avatar, link-preview image, favicons, sitemap, robots.txt
vercel.json             Redirects old resume links to the current resume
```

## Run it locally

Needs Node.js 18 or later.

```bash
git clone https://github.com/AltamashAhmad/portfolio.git
cd portfolio
npm install
npm run dev
```

The site opens at http://localhost:3000.

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the dev server on port 3000    |
| `npm run build`   | Build the production site into `dist/` |
| `npm run preview` | Serve the production build locally   |
| `npm run lint`    | Check the code with ESLint           |

### Contact form (optional)

Copy `.env.example` to `.env` and fill in your EmailJS public key, service ID and template ID. Without them, the form opens the visitor's email app instead of sending directly.

## Editing content

All text lives in `src/data/`, so updating experience, certificates, projects or skills means editing one data file, not the components.

## Deployment

Vercel builds and deploys every push to `main`. Each pull request gets its own preview deployment.

## Contact

- LinkedIn: [linkedin.com/in/altamash9648](https://www.linkedin.com/in/altamash9648/)
- GitHub: [github.com/AltamashAhmad](https://github.com/AltamashAhmad)
- Email: [altamashahmadajaz2@gmail.com](mailto:altamashahmadajaz2@gmail.com)

---

© 2026 Altamash Ahmad. The code is here for reference; the content (text, photos, resume) is personal.
