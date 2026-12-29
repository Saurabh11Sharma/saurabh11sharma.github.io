# Saurabh Sharma — Engineering Portfolio

**Live site:** https://saurabh11sharma.github.io  
**GitHub:** https://github.com/Saurabh11Sharma

A responsive professional portfolio for a Senior Software Engineer and Technical Lead with 13 years of experience across Node.js, TypeScript, AWS, React, Next.js, backend systems and engineering leadership.

## What the site contains

- A clear professional introduction and engineering focus.
- Core capabilities across backend, frontend, cloud, data, architecture and technical leadership.
- Links to public repositories with descriptions based on their current contents.
- Professional delivery summaries for UKRI Funding Service, Verizon NTT and SSENSE. The UKRI Award Management case study documents the engagement and architecture principles at a high level without exposing client implementation details. Client source code is private and is not published here.
- Career history, education and certification aligned with the current résumé.
- A learning section linking to the Developer Mastery Vault and selected technical books.
- Downloadable résumé, contact links and responsive layouts.
- Light / dark theme control and mobile navigation.

## Technology

- React 19
- Vite 8 with the official React plugin
- Lucide React icons
- Custom responsive CSS with a small framework-independent reset
- GitHub Pages with GitHub Actions
- Automated pull-request and push checks for production builds, WCAG A/AA accessibility scans, Chromium / Firefox / WebKit browser journeys, Lighthouse performance / accessibility / best-practice / SEO budgets and high/critical dependency vulnerability gating

## Run locally

Requirements: Node.js 22.x and npm. The `.nvmrc` file selects the supported major version; use a Node.js 22 release compatible with the Vite toolchain.

    git clone https://github.com/Saurabh11Sharma/saurabh11sharma.github.io.git
    cd saurabh11sharma.github.io
    npm ci
    npm run dev

Vite prints the local development URL in the terminal.

## Build and preview

    npm run build
    npm run preview

The production output is generated in the ignored `dist/` directory and is not committed to source control. Playwright and Lighthouse reports are also generated locally and ignored. Run `npm run check:site` after the build to verify required metadata, generated assets, résumé, favicon, robots file, sitemap, internal navigation targets, duplicate HTML IDs, safe new-tab link attributes, keyboard navigation hooks, reduced-motion accessibility support, and generated-output ignore rules. Run `npm run test:e2e` after a production build to execute Chromium, Firefox and WebKit browser tests for navigation, theme switching, skip navigation, résumé delivery, mobile overflow, automated WCAG checks, SEO metadata and portfolio-content consistency. Run `npm run lighthouse` to generate Lighthouse CI reports and enforce the repository's performance, accessibility, best-practice and SEO budgets.

## Deployment

The GitHub Actions workflow in .github/workflows/pages.yml builds the site on pushes to main, validates the generated production artifacts, and deploys the dist directory to GitHub Pages. The separate .github/workflows/quality.yml workflow runs the production build, artifact checks, cross-browser Playwright suite, axe-core WCAG scans and Lighthouse CI assertions for pushes and pull requests targeting main. Playwright, Lighthouse and npm audit reports are uploaded as workflow artifacts. Dependabot is configured in .github/dependabot.yml to check npm dependencies and GitHub Actions weekly, grouping production dependencies and keeping the Vite toolchain updates together. The site has no Tailwind utility-class usage; the previous Tailwind-only reset and unused animation dependency were removed to reduce build dependencies. Major toolchain upgrades are merged only after their configuration changes and CI checks are validated. GitHub Pages must be configured to use GitHub Actions as its build and deployment source.

## Project structure

    public/
      favicon.svg
      Saurabh_Sharma.pdf
    src/
      App.jsx
      index.css
      main.jsx
    docs/
      case-studies/
        ukri-award-management.md
      seo-and-search-console.md
      portfolio-content-review.md
      accessibility-performance-baseline.md
    scripts/
      check-site.mjs
      check-live-site.mjs
    tests/
      e2e/
        portfolio.spec.js
    LICENSE
    .nvmrc
    .github/
      dependabot.yml
      workflows/
        pages.yml
        quality.yml
    .lighthouserc.json
    playwright.config.js
    index.html
    package.json
    vite.config.js

## Updating portfolio content

Most content is defined near the top of src/App.jsx:

- PROFILE — name, role, contact links and résumé path.
- expertise — capability cards.
- projects — public repository cards.
- experience — professional career timeline.
- books and education — reading list, education and certification.

Keep claims verifiable and link project cards to the exact repository. Client work should be described as professional experience or a case study; do not publish proprietary source code or confidential data.

## Résumé asset

The site serves `public/Saurabh_Sharma.pdf` at `/Saurabh_Sharma.pdf`. Keep this canonical asset aligned with the latest approved résumé before sharing the portfolio with recruiters. The repository also retains the original uploaded filename as a separate copy.

## License

The repository is distributed under the MIT License. See LICENSE for the complete terms.
