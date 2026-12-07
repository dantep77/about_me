// Scans every built page in _site with axe for WCAG 2.0/2.1/2.2 A + AA,
// in light and dark themes, at desktop and mobile widths. Exits 1 on any violation.
// Run `npm run build` first. Uses the installed Google Chrome (no browser download).
import { createServer } from "node:http";
import { readFile, readdir } from "node:fs/promises";
import { extname, join } from "node:path";
import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";

const ROOT = "_site";
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".pdf": "application/pdf", ".ico": "image/x-icon" };

const server = createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (path.endsWith("/")) path += "index.html";
  try {
    const body = await readFile(join(ROOT, path));
    res.writeHead(200, { "Content-Type": TYPES[extname(path)] ?? "application/octet-stream" }).end(body);
  } catch {
    res.writeHead(404).end();
  }
}).listen(0);
const base = `http://localhost:${server.address().port}`;

const pages = (await readdir(ROOT, { recursive: true }))
  .filter((f) => f.endsWith(".html"))
  .map((f) => "/" + f.replaceAll("\\", "/").replace(/index\.html$/, ""));

const browser = await chromium.launch({ channel: "chrome" });
let failures = 0;
for (const colorScheme of ["light", "dark"]) {
  for (const viewport of [{ width: 1280, height: 800 }, { width: 320, height: 640 }]) {
    const context = await browser.newContext({ colorScheme, viewport });
    const page = await context.newPage();
    for (const path of pages) {
      await page.goto(base + path);
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
        .analyze();
      const label = `${path} [${colorScheme}, ${viewport.width}px]`;
      if (violations.length === 0) {
        console.log(`pass  ${label}`);
        continue;
      }
      failures += violations.length;
      console.log(`FAIL  ${label}`);
      for (const v of violations) {
        console.log(`  - ${v.id} (${v.impact}): ${v.help}`);
        for (const n of v.nodes) console.log(`      ${n.target.join(" ")}`);
      }
    }
    await context.close();
  }
}
await browser.close();
server.close();
console.log(failures ? `\n${failures} violation(s)` : "\nNo axe violations");
process.exit(failures ? 1 : 0);
