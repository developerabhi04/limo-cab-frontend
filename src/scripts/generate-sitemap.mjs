// Generates public/sitemap.xml from real routes only.
// Runs automatically before every build (npm run build).
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { SITE_URL, sitemapPaths } from "../data/siteDirectory.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outFile = resolve(__dirname, "../../public/sitemap.xml");

function escapeXml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

const today = new Date().toISOString().slice(0, 10);

const urls = [...new Set(sitemapPaths)].map((path) => {
  const loc = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`;
});

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, xml, "utf8");

console.log(`sitemap.xml written with ${urls.length} URLs`);