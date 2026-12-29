const origin = process.env.SITE_URL ?? "https://saurabh11sharma.github.io";
const failures = [];

function check(condition, message) {
  if (condition) console.log(`PASS  ${message}`);
  else {
    console.error(`FAIL  ${message}`);
    failures.push(message);
  }
}

async function get(path) {
  const response = await fetch(new URL(path, origin), {
    headers: { "user-agent": "portfolio-live-smoke-check/1.0" },
    signal: AbortSignal.timeout(15000),
  });
  check(response.ok, `${path} responds successfully (HTTP ${response.status})`);
  return response;
}

const [homeResponse, robotsResponse, sitemapResponse, resumeResponse, buildInfoResponse] = await Promise.all([
  get("/"),
  get("/robots.txt"),
  get("/sitemap.xml"),
  get("/Saurabh_Sharma.pdf"),
  get("/build-info.json"),
]);

if (homeResponse.ok) {
  const html = await homeResponse.text();
  check(html.includes("<title>Saurabh Sharma | Senior Software Engineer & Technical Lead</title>"),
    "Live homepage serves the expected title");
  check(html.includes('rel="canonical" href="https://saurabh11sharma.github.io/"'),
    "Live homepage serves its canonical URL");
  check(html.includes('name="robots" content="index, follow'),
    "Live homepage permits indexing");
  const description = html.match(/<meta name="description" content="([^"]+)"/i)?.[1] ?? "";
  check(description.length >= 100 && description.length <= 160,
    `Live meta description has a useful length (${description.length} characters)`);
  const jsonLdStart = html.indexOf('<script type="application/ld+json">');
  const jsonLdEnd = html.indexOf("</script>", jsonLdStart);
  const jsonld = jsonLdStart >= 0 && jsonLdEnd > jsonLdStart ? html.slice(jsonLdStart + 35, jsonLdEnd) : null;
  let person;
  try { person = JSON.parse(jsonld ?? "null"); } catch { person = null; }
  check(person?.["@type"] === "Person" && person?.name === "Saurabh Sharma",
    "Live Person JSON-LD is parseable and identifies the portfolio owner");

  const assetPaths = [...html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)].map(match => match[1]);
  const javascriptAssets = assetPaths.filter(path => path.split("?")[0].endsWith(".js"));
  const stylesheetAssets = assetPaths.filter(path => path.split("?")[0].endsWith(".css"));
  check(javascriptAssets.length > 0, "Live homepage references a JavaScript application bundle");
  check(stylesheetAssets.length > 0, "Live homepage references a stylesheet bundle");

  const siteOrigin = new URL(origin).origin;
  await Promise.all(assetPaths.map(async path => {
    const assetUrl = new URL(path, origin);
    check(assetUrl.origin === siteOrigin, `Built asset is served from the portfolio origin: ${path}`);
    if (assetUrl.origin !== siteOrigin) return;

    const response = await get(assetUrl.href);
    const expectedType = path.endsWith(".js") ? "javascript" : "text/css";
    check((response.headers.get("content-type") ?? "").includes(expectedType),
      `Live asset has the expected content type: ${path}`);
    const bytes = await response.arrayBuffer();
    check(bytes.byteLength > 0, `Live asset is not empty: ${path}`);
  }));
}

if (buildInfoResponse.ok) {
  let buildInfo = null;
  try {
    buildInfo = await buildInfoResponse.json();
  } catch {
    buildInfo = null;
  }
  check(buildInfo && /^[a-f0-9]{40}$/.test(buildInfo.commit),
    "Live site exposes a valid deployed source commit");
  check(buildInfo && !Number.isNaN(Date.parse(buildInfo.builtAt)),
    "Live site exposes a valid build timestamp");
  if (process.env.GITHUB_SHA) {
    check(buildInfo?.commit === process.env.GITHUB_SHA.toLowerCase(),
      `Live source commit matches the deployment workflow commit (${process.env.GITHUB_SHA.slice(0, 7)})`);
  }
}

if (robotsResponse.ok) {
  check((await robotsResponse.text()).includes("Sitemap: https://saurabh11sharma.github.io/sitemap.xml"),
    "Live robots.txt points to the sitemap");
}
if (sitemapResponse.ok) {
  const sitemap = await sitemapResponse.text();
  check(sitemap.includes("<loc>https://saurabh11sharma.github.io/</loc>"),
    "Live sitemap lists the canonical homepage");
}
if (resumeResponse.ok) {
  check((resumeResponse.headers.get("content-type") ?? "").includes("application/pdf"),
    "Live résumé is served as a PDF");
}

if (failures.length) {
  console.error(`Live-site validation failed: ${failures.length} check(s).`);
  process.exitCode = 1;
} else {
  console.log("All live-site checks passed.");
}
