# Accessibility and performance baseline

**Measured:** 11 December 2026  
**Environment:** Lighthouse CI, desktop preset, GitHub-hosted Ubuntu runner, two independent Lighthouse runs against the production Vite preview build.

## Lighthouse scores

| Category | Run 1 | Run 2 | CI minimum |
|---|---:|---:|---:|
| Performance | 100 | 100 | 95 |
| Accessibility | 100 | 100 | 95 |
| Best practices | 100 | 100 | 95 |
| SEO | 100 | 100 | 95 |

## Key measured metrics

| Metric | Run 1 | Run 2 | Guardrail |
|---|---:|---:|---:|
| First Contentful Paint | 206 ms | 205 ms | Informational |
| Largest Contentful Paint | 206 ms | 205 ms | Warning above 2,500 ms |
| Cumulative Layout Shift | 0.00 | 0.00 | Warning above 0.10 |
| Total transferred resource weight | 84.5 KB | 84.5 KB | Warning above 150 KB |

These are synthetic desktop lab measurements from a GitHub-hosted runner, not field data from visitors. Browser version, runner load, network simulation and Lighthouse updates can change the readings. Treat the numbers as a reproducible starting point rather than a user-experience guarantee.

## Enforced quality gates

- axe-core scans WCAG 2.0 / 2.1 / 2.2 A and AA criteria in light theme, dark theme and the expanded mobile navigation state.
- Playwright exercises the same core journeys in Chromium, Firefox and WebKit.
- Lighthouse CI requires at least 95/100 in performance, accessibility, best practices and SEO.
- Resource weight, LCP and CLS have warning budgets to expose regressions before they become severe.
- npm audit must have no high or critical vulnerabilities.
- After a Pages deployment, a separate live smoke test checks the real public homepage, canonical metadata, JSON-LD, robots.txt, sitemap and résumé PDF.

## Interpreting results

Axe and Lighthouse automate many checks but do not replace keyboard-only review, screen-reader testing, zoom/reflow review or manual inspection of real content. Review the uploaded Playwright and Lighthouse artifacts when a gate fails. Update thresholds only after understanding the regression; do not lower a threshold merely to make CI pass.
