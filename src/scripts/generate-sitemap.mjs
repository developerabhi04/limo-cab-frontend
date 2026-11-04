// scripts/generate-sitemap.mjs

import {
  mkdir,
  writeFile,
} from "node:fs/promises";

import {
  SITE_URL,
  sitemapPaths,
} from "../src/data/siteDirectory.js";

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

const baseUrl = `${SITE_URL.replace(/\/+$/, "")}/`;

const urls = sitemapPaths.map((path) => {
  const absoluteUrl = new URL(path, baseUrl).href;

  return [
    "  <url>",
    `    <loc>${escapeXml(absoluteUrl)}</loc>`,
    "  </url>",
  ].join("\n");
});

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls,
  "</urlset>",
  "",
].join("\n");

await mkdir("public", { recursive: true });

await writeFile(
  "public/sitemap.xml",
  xml,
  "utf8"
);

console.log(
  `Generated sitemap.xml with ${sitemapPaths.length} URLs.`
);