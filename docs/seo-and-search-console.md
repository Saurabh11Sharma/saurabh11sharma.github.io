# SEO and search-engine maintenance

This portfolio is a static, single-page site hosted on GitHub Pages. Its crawlable entry point is the homepage; the sections are navigable anchors, not separate URLs.

## Automated checks

The repository validates production HTML metadata, canonical URL, robots directives, Open Graph and Twitter metadata, Person JSON-LD, sitemap and robots file. Browser tests request these resources from the production build, parse the JSON-LD and verify that the sitemap and robots file are served. Lighthouse CI checks SEO, accessibility, best practices and performance on every pull request and push to main.

## Performance and accessibility baseline

The measured Lighthouse baseline and the automated quality gates are recorded in [accessibility-performance-baseline.md](accessibility-performance-baseline.md). These synthetic desktop scores are not real-user field metrics.

## Google Search Console setup

Search Console ownership and indexing are account-level actions and cannot be completed by the repository workflow.

1. Open Google Search Console at https://search.google.com/search-console/about and add the exact property https://saurabh11sharma.github.io/.
2. Complete one of Google's offered ownership-verification methods. For a GitHub Pages site, the HTML file or HTML meta-tag method may be convenient; follow the verification instructions shown for the property.
3. After ownership is verified, open Sitemaps and submit https://saurabh11sharma.github.io/sitemap.xml.
4. Use URL Inspection for the homepage, run a live test, and request indexing if Google reports that the page is eligible.
5. Review Pages / Indexing, Core Web Vitals and HTTPS reports periodically. Investigate exclusions and real-user performance issues rather than repeatedly requesting indexing.
6. Keep the sitemap limited to canonical, indexable URLs. Add URLs only if the site later gains separately addressable pages.

## Important limitations

- A passing Lighthouse SEO score does not guarantee indexing, ranking, rich results or a particular search position.
- Structured data is machine-readable context, not a ranking guarantee. Keep the Person details and profile links accurate.
- GitHub Pages does not provide arbitrary response-header configuration for this project. Do not claim custom security headers are deployed unless the hosting architecture changes.
- No sitemap lastmod value is added until the project has a reliable source of page-modification dates; publishing a fabricated timestamp would mislead crawlers.

## Content and link review

Before publishing a career or project update, check it against the approved résumé and the public repository itself. Use exact employer / client relationships, dates and role descriptions. Avoid unverified metrics, confidential client details and claims that imply a public demo when only source code is available. Re-check every repository and learning-resource URL when changing the portfolio content.
