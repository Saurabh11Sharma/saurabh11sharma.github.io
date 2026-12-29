import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const dist = join(root, "dist");
const failures = [];

function check(condition, message) {
  if (condition) {
    console.log(`PASS  ${message}`);
  } else {
    console.error(`FAIL  ${message}`);
    failures.push(message);
  }
}

check(existsSync(join(root, "LICENSE")), "Repository includes its declared MIT license");

const gitignorePath = join(root, ".gitignore");
check(existsSync(gitignorePath), "Repository includes generated-file ignore rules");
if (existsSync(gitignorePath)) {
  const ignoreRules = new Set(readFileSync(gitignorePath, "utf8").split(/\r?\n/).map(rule => rule.trim()));
  for (const directory of ["dist", "node_modules", "playwright-report", "test-results", ".lighthouseci"]) {
    check(ignoreRules.has(`/${directory}/`), `Generated directory is ignored: ${directory}/`);
  }
}

const cssPath = join(root, "src", "index.css");
check(existsSync(cssPath), "Portfolio stylesheet is available");
if (existsSync(cssPath)) {
  const stylesheet = readFileSync(cssPath, "utf8");
  check(/@media\s*\(prefers-reduced-motion:\s*reduce\)/i.test(stylesheet),
    "Styles respect the user's reduced-motion preference");
  check(/:focus-visible\s*\{/i.test(stylesheet),
    "Keyboard focus has a visible focus indicator");
}

const appPath = join(root, "src", "App.jsx");
check(existsSync(appPath), "Portfolio application source is available");

if (existsSync(appPath)) {
  const source = readFileSync(appPath, "utf8");
  check(/className="skip-link"/.test(source) && /href="#main-content"/.test(source),
    "A keyboard-accessible skip link targets the main content");
  check(/aria-expanded=\{mobileOpen\}/.test(source) && /aria-controls="primary-navigation"/.test(source),
    "Mobile navigation exposes its expanded state and controlled navigation region");
  const idValues = [...source.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]);
  const ids = new Set(idValues);
  const duplicateIds = [...new Set(idValues.filter((id, index) => idValues.indexOf(id) !== index))];
  check(duplicateIds.length === 0,
    duplicateIds.length === 0 ? "Static HTML id attributes are unique" : `Duplicate HTML id attributes: ${duplicateIds.join(", ")}`);
  const anchors = [...source.matchAll(/\bhref=["']#([^"']+)["']/g)].map(match => match[1]);
  check(anchors.length > 0, "Portfolio contains internal navigation links");
  for (const anchor of anchors) {
    check(ids.has(anchor), `Internal link target exists: #${anchor}`);
  }

  const projectUrls = [...source.matchAll(/href:\s*"(https:\/\/github\.com\/Saurabh11Sharma\/[^"]+)"/g)].map(match => match[1]);
  check(projectUrls.length === 8 && new Set(projectUrls).size === projectUrls.length && projectUrls.every(url => url.startsWith("https://github.com/Saurabh11Sharma/")),
    "Eight public project cards use unique HTTPS GitHub repository links");
  const newTabLinks = [...source.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)].map(match => match[0]);
  check(newTabLinks.every(tag => /\brel="[^"]*(?:noopener|noreferrer)[^"]*"/.test(tag)),
    "Links opening new tabs include safe rel attributes");
}

const buildInfoPath = join(dist, "build-info.json");
check(existsSync(buildInfoPath), "Build provenance file is included in deployment output");
if (existsSync(buildInfoPath)) {
  let buildInfo = null;
  try {
    buildInfo = JSON.parse(readFileSync(buildInfoPath, "utf8"));
  } catch {
    buildInfo = null;
  }
  check(buildInfo && /^(?:[a-f0-9]{40}|local)$/.test(buildInfo.commit),
    "Build provenance contains a valid source commit identifier");
  check(buildInfo && !Number.isNaN(Date.parse(buildInfo.builtAt)),
    "Build provenance contains a valid build timestamp");
  if (process.env.GITHUB_SHA) {
    check(buildInfo?.commit === process.env.GITHUB_SHA.toLowerCase(),
      "Build provenance matches the GitHub Actions source commit");
  }
}

const htmlPath = join(dist, "index.html");
check(existsSync(htmlPath), "Vite generated dist/index.html");

if (existsSync(htmlPath)) {
  const html = readFileSync(htmlPath, "utf8");
  check(/<html\b[^>]*lang="en"/i.test(html), "Document declares its primary language");
  check(/name="viewport"/i.test(html), "Page declares a responsive viewport");
  check(/<title>[^<]+<\/title>/i.test(html), "Page has a document title");
  check(/<main\\b[^>]*id="main-content"/i.test(html), "Homepage main content is present in the initial HTML response");
  check(/<h1\\b[^>]*>[\\s\\S]*?Saurabh Sharma[\\s\\S]*?<\\/h1>/i.test(html),
    "Primary portfolio heading is server-rendered for search crawlers");
  check(/SaaS Platform/.test(html) && /Award Management module/.test(html),
    "Key project and career content is available without client-side JavaScript");
  const renderedProjectLinks = [...html.matchAll(/href="https:\\/\\/github\\.com\\/Saurabh11Sharma\\/[^"]+"/g)];
  check(renderedProjectLinks.length >= 8, "Project links are present in the pre-rendered homepage");
  const description = html.match(/<meta name="description" content="([^"]+)"/i)?.[1] ?? "";
  check(description.length >= 100 && description.length <= 160,
    `Meta description is concise and descriptive (${description.length} characters)`);
  check(/<link rel="canonical" href="https:\/\/saurabh11sharma\.github\.io\/"\s*\/>/i.test(html),
    "Canonical URL points to the production portfolio");
  check(/<meta name="robots" content="index, follow/i.test(html),
    "Search crawlers are allowed to index the site");
  check(/property="og:title"/i.test(html), "Page has Open Graph title metadata");
  check(/property="og:description"/i.test(html), "Page has Open Graph description metadata");
  check(/name="twitter:card"/i.test(html), "Page has a Twitter card type");
  const jsonLdStart = html.indexOf('<script type="application/ld+json">');
  const jsonLdEnd = html.indexOf("</script>", jsonLdStart);
  let personData = null;
  try { personData = jsonLdStart >= 0 && jsonLdEnd > jsonLdStart ? JSON.parse(html.slice(jsonLdStart + 35, jsonLdEnd)) : null; } catch { personData = null; }
  check(personData?.["@context"] === "https://schema.org" && personData?.["@type"] === "Person" && personData?.name === "Saurabh Sharma",
    "Person structured data is valid JSON-LD with the expected identity");

  const assetPaths = [
    ...[...html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)].map(match => match[1]),
  ];

  check(assetPaths.length > 0, "Built HTML references JavaScript or CSS assets");
  for (const asset of assetPaths) {
    const localPath = asset.startsWith("/")
      ? join(dist, asset.slice(1))
      : join(dist, asset);
    check(existsSync(localPath), `Built asset exists: ${asset}`);

    if (existsSync(localPath) && asset.endsWith(".css")) {
      const builtCss = readFileSync(localPath, "utf8");
      check(!/@tailwind\\b|tailwindcss/i.test(builtCss),
        "Built CSS does not contain removed Tailwind directives or runtime references");
    }

    if (existsSync(localPath)) {
      const sizeBytes = statSync(localPath).size;
      const extension = asset.split("?")[0].split(".").pop()?.toLowerCase();
      const budgetBytes = extension === "js"
        ? 350 * 1024
        : extension === "css"
          ? 40 * 1024
          : Number.POSITIVE_INFINITY;
      if (Number.isFinite(budgetBytes)) {
        const sizeKiB = (sizeBytes / 1024).toFixed(1);
        const budgetKiB = (budgetBytes / 1024).toFixed(0);
        check(sizeBytes <= budgetBytes,
          `Built ${extension.toUpperCase()} asset stays within the ${budgetKiB} KiB budget (${sizeKiB} KiB)`);
      }
    }
  }
}

check(existsSync(join(dist, "Saurabh_Sharma.pdf")), "Résumé PDF is included in deployment output");
check(existsSync(join(dist, "favicon.svg")), "Favicon is included in deployment output");
check(existsSync(join(dist, "robots.txt")), "robots.txt is included in deployment output");
check(existsSync(join(dist, "sitemap.xml")), "sitemap.xml is included in deployment output");

if (existsSync(join(dist, "sitemap.xml"))) {
  const sitemap = readFileSync(join(dist, "sitemap.xml"), "utf8");
  check(sitemap.includes("<urlset") && sitemap.includes("<loc>https://saurabh11sharma.github.io/</loc>"),
    "Sitemap contains the canonical production homepage URL");
  const robots = readFileSync(join(dist, "robots.txt"), "utf8");
  check(robots.includes("Sitemap: https://saurabh11sharma.github.io/sitemap.xml"),
    "robots.txt advertises the canonical sitemap URL");
}

if (failures.length > 0) {
  console.error(`\nSite validation failed: ${failures.length} check(s).`);
  process.exitCode = 1;
} else {
  console.log("\nAll portfolio build checks passed.");
}
