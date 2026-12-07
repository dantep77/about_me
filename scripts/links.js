// Checks every link in _site: internal links must resolve to a built file,
// external links must return a non-error status. Exits 1 on any broken link.
// Run `npm run build` first.
import { readFile, readdir, access } from "node:fs/promises";
import { join } from "node:path";

const ROOT = "_site";
const { url: SITE } = JSON.parse(await readFile("src/_data/site.json", "utf8"));
const files = (await readdir(ROOT, { recursive: true })).filter((f) => f.endsWith(".html"));

const internal = new Map(); // path -> pages that link to it
const external = new Map(); // url -> pages that link to it
for (const f of files) {
  const html = await readFile(join(ROOT, f), "utf8");
  for (let [, href] of html.matchAll(/\shref="([^"]+)"/g)) {
    // Links to this site's own URL (canonical, etc.) are checked against the build,
    // so pages that aren't deployed yet don't fail.
    if (href.startsWith(SITE)) href = href.slice(SITE.length) || "/";
    const target = href.startsWith("/") ? internal : /^https?:/.test(href) ? external : null;
    if (!target) continue; // mailto:, #fragments
    const key = target === internal ? href.split(/[?#]/)[0] : href;
    target.set(key, [...(target.get(key) ?? []), f]);
  }
}

const broken = [];
for (const [path, from] of internal) {
  const file = join(ROOT, path.endsWith("/") ? path + "index.html" : path);
  await access(file).catch(() => broken.push([path, "missing file", from]));
}

// Hosts that block bots: LinkedIn answers 999, Streamlit loops through a cookie login.
// For these, any response that isn't an error (including the first redirect) counts as up.
const BOT_WALLED = /(^|\.)(linkedin\.com|streamlit\.app)$/;
await Promise.all(
  [...external].map(async ([url, from]) => {
    const walled = BOT_WALLED.test(new URL(url).hostname);
    // 429 = rate limited: the page exists, so don't fail CI over it.
    const ok = (status) => status < 400 || status === 429 || (walled && status === 999);
    try {
      const res = await fetch(url, {
        redirect: walled ? "manual" : "follow",
        signal: AbortSignal.timeout(15000),
        headers: { "User-Agent": "Mozilla/5.0 (link check)" },
      });
      if (!ok(res.status)) broken.push([url, `HTTP ${res.status}`, from]);
    } catch (e) {
      broken.push([url, e.name === "TimeoutError" ? "timeout" : e.message, from]);
    }
  })
);

console.log(`Checked ${internal.size} internal and ${external.size} external links.`);
for (const [link, why, from] of broken) console.log(`BROKEN ${link} (${why}) on ${[...new Set(from)].join(", ")}`);
process.exit(broken.length ? 1 : 0);
