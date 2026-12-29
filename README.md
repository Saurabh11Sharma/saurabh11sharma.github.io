# Saurabh Sharma — Engineering Portfolio

[![Portfolio quality checks](https://github.com/Saurabh11Sharma/saurabh11sharma.github.io/actions/workflows/quality.yml/badge.svg?branch=main)](https://github.com/Saurabh11Sharma/saurabh11sharma.github.io/actions/workflows/quality.yml)
[![GitHub Pages deployment](https://github.com/Saurabh11Sharma/saurabh11sharma.github.io/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/Saurabh11Sharma/saurabh11sharma.github.io/actions/workflows/pages.yml)

**Live portfolio:** [saurabh11sharma.github.io](https://saurabh11sharma.github.io/)  
**GitHub:** [Saurabh11Sharma](https://github.com/Saurabh11Sharma) · **LinkedIn:** [Saurabh Sharma](https://www.linkedin.com/in/saurabh11sharma/)

A responsive professional portfolio presenting Saurabh Sharma's work as a Senior Software Engineer and Technical Lead, with 13 years of experience across backend engineering, JavaScript / TypeScript, cloud systems, full-stack development and technical leadership.

---

## Purpose

This repository contains the source code and deployment pipeline for the public portfolio website. It gives recruiters, engineering leaders and collaborators a concise view of professional experience, core engineering capabilities, selected public projects, technical learning and contact details.

The website is a static, single-page application. It does not expose client source code or act as a backend service.

## Featured public repositories

The portfolio links to these public repositories. Descriptions are intentionally scoped to the visible project content; a learning or active-development repository should not be interpreted as a production service.

| Repository | Area | What it contains |
|---|---|---|
| [SaaS Platform Backend](https://github.com/Saurabh11Sharma/saas-platform-backend) | Flagship backend project | Multi-tenant SaaS reference implementation focused on service boundaries, Hexagonal Architecture and replaceable infrastructure adapters. Development is ongoing. |
| [NestJS API](https://github.com/Saurabh11Sharma/nestjs-api) | Backend API | NestJS / TypeScript API project covering authentication, sessions, guarded routes and reporting workflows. |
| [NestJS Microservices](https://github.com/Saurabh11Sharma/nestjs-microservices) | Distributed systems | Multi-application workspace with service boundaries, shared libraries and Docker-based local development. |
| [AWS Serverless Node.js](https://github.com/Saurabh11Sharma/serverless-aws-nodejs) | Cloud engineering | Node.js service examples organised around AWS serverless development. |
| [DSA Practice](https://github.com/Saurabh11Sharma/dsa-practice) | Algorithms | TypeScript data-structure and algorithm practice. |
| [Udemy Auto-Skip](https://github.com/Saurabh11Sharma/udemy-auto-skip-quiz-article) | Browser extension | Experimental Manifest V3 Chrome extension with a popup toggle, background service worker and content script for advancing past quiz / article curriculum items on Udemy. |
| [Developer Mastery Vault](https://github.com/Saurabh11Sharma/Dev_Mastery_Vault) | Engineering knowledge base | Structured notes covering senior engineering, architecture, system design, Node.js, PostgreSQL and AWS. |
| [AI / ML Learning Vault](https://github.com/Saurabh11Sharma/AI_ML_Learning) | Technical learning | Organised workspace for AI / ML learning notes, resources and projects. |

## Website capabilities

- Professional introduction, engineering focus, expertise and career timeline.
- Selected public repositories and a high-level UKRI Funding Service delivery case study.
- Learning section with education, certification, technical books and engineering notes.
- Downloadable résumé, email, GitHub and LinkedIn contact links.
- Responsive desktop, tablet and narrow mobile layouts, including 320px viewports.
- Theme follows the operating-system light / dark preference by default; an explicit visitor choice persists between visits.
- Keyboard skip link, visible focus, Escape-to-close mobile navigation and focus restoration.
- Reduced-motion preferences, canonical URL, Open Graph / Twitter metadata, Person JSON-LD, robots.txt and sitemap.xml.

## Technology

| Area | Technology |
|---|---|
| UI | React 19 |
| Build tooling | Vite 8, official React plugin |
| Icons | Lucide React |
| Styling | Custom responsive CSS; no CSS utility framework |
| Runtime | Node.js 22.x and npm |
| Browser testing | Playwright — Chromium, Firefox and WebKit |
| Accessibility testing | axe-core — WCAG 2.0 / 2.1 / 2.2 A and AA |
| Performance / SEO | Lighthouse CI |
| Hosting | GitHub Pages |
| Automation | GitHub Actions and Dependabot |

## Run locally

### Requirements

- Node.js 22.x
- npm

The [`.nvmrc`](.nvmrc) file specifies the supported Node.js major version.

### Install and start

```bash
git clone https://github.com/Saurabh11Sharma/saurabh11sharma.github.io.git
cd saurabh11sharma.github.io
npm ci
npm run dev
```

Vite prints the local development URL in the terminal.

## Build and validate

```bash
npm run build
npm run check:site
npm run test:e2e
npm run audit:a11y
npm run lighthouse
npm run preview
```

The build command also creates `dist/build-info.json`. It records the source commit, Git ref and build timestamp. In GitHub Actions the commit comes from `GITHUB_SHA`; for a local build it is marked as `local`. The Pages smoke test compares the live commit with the commit that triggered the deployment, so a successful smoke test verifies the exact source revision that is live.

Generated output and reports are ignored by Git: `dist/`, Playwright reports, test results and Lighthouse artifacts are not source files and should not be committed.

## Quality gates

Every pull request targeting `main` and every push to `main` runs the portfolio quality workflow.

| Check | What it protects |
|---|---|
| Dependency audit | Fails on high or critical npm vulnerabilities. |
| Production build | Confirms the application compiles for deployment. |
| Artifact validation | Checks metadata, assets, résumé, favicon, sitemap, robots file, internal links, project links, build provenance and repository hygiene. |
| Playwright | Exercises navigation, theme behavior, mobile widths, résumé delivery, build metadata, content consistency and browser journeys in Chromium, Firefox and WebKit. |
| axe-core | Scans light theme, dark theme and expanded mobile navigation for automated WCAG A / AA violations. |
| Lighthouse CI | Requires at least 95/100 in performance, accessibility, best practices and SEO. |
| GitGuardian | Runs repository secret-detection checks. |

The thresholds and workflow implementation are maintained in [`.github/workflows/quality.yml`](.github/workflows/quality.yml) and [`.lighthouserc.json`](.lighthouserc.json). Workflow reports are uploaded as artifacts.

Automated accessibility checks do not replace manual keyboard, screen-reader, zoom and real-content reviews. Lighthouse scores are lab measurements, not a guarantee of search ranking or real-user performance.

## Deployment

The site is hosted at [https://saurabh11sharma.github.io/](https://saurabh11sharma.github.io/).

The [Pages workflow](.github/workflows/pages.yml):

1. Runs on pushes to `main` or manual dispatch.
2. Installs dependencies, builds the Vite application and validates production artifacts.
3. Publishes the `dist/` directory to GitHub Pages.
4. Runs a live smoke check after deployment.

The live smoke check verifies the homepage, SEO metadata, Person JSON-LD, résumé PDF, robots.txt, sitemap, JavaScript and CSS bundles, and the deployed build commit. The commit check must match the workflow's `GITHUB_SHA`.

The separate [quality workflow](.github/workflows/quality.yml) runs on pull requests and pushes. GitHub Pages must use **GitHub Actions** as its deployment source.

## Project structure

```text
.
├── .github/
│   ├── dependabot.yml
│   └── workflows/
│       ├── pages.yml
│       └── quality.yml
├── docs/
│   ├── accessibility-performance-baseline.md
│   ├── case-studies/
│   │   └── ukri-award-management.md
│   ├── portfolio-content-review.md
│   └── seo-and-search-console.md
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── Saurabh_Sharma.pdf
├── scripts/
│   ├── check-live-site.mjs
│   ├── check-site.mjs
│   └── write-build-info.mjs
├── src/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── tests/
│   └── e2e/
│       └── portfolio.spec.js
├── .gitignore
├── .nvmrc
├── .lighthouserc.json
├── index.html
├── package.json
├── package-lock.json
├── playwright.config.js
└── vite.config.js
```

## Updating portfolio content

Most visible content lives in [`src/App.jsx`](src/App.jsx):

- `PROFILE` — name, role, location, contact links and résumé path.
- `expertise` — capability cards.
- `projects` — public repository cards.
- `experience` — professional career timeline.
- `books` and `education` — learning resources, education and certification.

When adding or changing a project card:

1. Confirm the repository exists, is public and is not archived.
2. Read its current README and describe only what is implemented.
3. Keep the card URL, project-count check, browser assertions and this README in sync.
4. Update [`docs/portfolio-content-review.md`](docs/portfolio-content-review.md) with the review date and verified destinations.
5. Run the full quality workflow before merging.

Keep employer / client relationships and career dates aligned with the approved résumé. Describe private client work at a high level only; do not publish proprietary source code, confidential diagrams, credentials or client data.

## Documentation

- [Accessibility and performance baseline](docs/accessibility-performance-baseline.md)
- [Portfolio content and repository-link review](docs/portfolio-content-review.md)
- [SEO and Search Console maintenance](docs/seo-and-search-console.md)
- [UKRI Award Management case study](docs/case-studies/ukri-award-management.md)

## Résumé asset

The public résumé is served from `public/Saurabh_Sharma.pdf` at `/Saurabh_Sharma.pdf`. Keep this canonical PDF aligned with the latest approved résumé before sharing the site with recruiters.

## License

This repository is distributed under the MIT License. See [`LICENSE`](LICENSE) for the complete terms.
