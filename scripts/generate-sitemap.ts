/**
 * Regenerates public/sitemap.xml from the service and location data.
 * Run after adding or renaming a service/location:  npx tsx scripts/generate-sitemap.ts
 */
import { writeFileSync } from "node:fs";
import { SERVICES, LOCATIONS, REAL_IMAGES } from "../src/lib/business-data";
import { SITE_URL } from "../src/lib/seo";

const today = new Date().toISOString().slice(0, 10);
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

type Entry = { path: string; priority: string; changefreq: string; image?: string; title?: string };

const entries: Entry[] = [
  { path: "/", priority: "1.0", changefreq: "weekly", image: REAL_IMAGES.bathroomTiled1 },
  { path: "/services", priority: "0.9", changefreq: "monthly", image: REAL_IMAGES.boilerInstall },
  ...SERVICES.map((s) => ({
    path: `/services/${s.slug}`,
    priority: "0.8",
    changefreq: "monthly",
    image: s.primaryImage,
    title: s.name,
  })),
  ...LOCATIONS.map((l) => ({
    path: `/locations/${l.slug}`,
    priority: "0.8",
    changefreq: "monthly",
    image: l.images[0],
    title: l.name,
  })),
  { path: "/about", priority: "0.6", changefreq: "yearly", image: REAL_IMAGES.bathroomTiled2 },
  { path: "/contact", priority: "0.7", changefreq: "yearly" },
];

const body = entries
  .map((e) => {
    const loc = `${SITE_URL}${e.path === "/" ? "/" : e.path}`;
    const img = e.image
      ? `\n    <image:image>\n      <image:loc>${esc(e.image)}</image:loc>\n    </image:image>`
      : "";
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>${img}\n  </url>`;
  })
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${body}
</urlset>
`;

writeFileSync(new URL("../public/sitemap.xml", import.meta.url), xml);
console.log(`sitemap.xml written with ${entries.length} URLs`);
