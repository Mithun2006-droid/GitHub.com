/**
 * Builds a standalone, single-file HTML snapshot of the homepage:
 * - inlines the compiled CSS
 * - embeds the Mona Sans / Mono variable fonts as base64 data URIs
 * - inlines the SVG favicon
 * - strips Next.js hydration scripts. The snapshot stays fully readable
 *   because reveal animations are gated behind a `.js` class that is only
 *   added by JavaScript (which is removed here).
 *
 * Usage: node scripts/export-static-html.mjs [http://localhost:3000] [out.html]
 */
import { readFile, writeFile } from "node:fs/promises";

const base = process.argv[2] ?? "http://localhost:3000";
const out = process.argv[3] ?? "static/github-homepage.html";

const html = await (await fetch(`${base}/`)).text();

// 1. Inline the stylesheet(s)
let css = "";
for (const m of html.matchAll(
  /<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g,
)) {
  const sheet = await (await fetch(`${base}${m[1]}`)).text();
  css += sheet + "\n";
}
if (!css) throw new Error("No stylesheet found in HTML");

// 2. Embed font files referenced by the CSS as data URIs
//    (the compiled CSS references /_next/static/media relatively as ../media/)
for (const m of css.matchAll(/url\((?:\.\.\/|\/_next\/static\/)(media\/[^)]+?\.woff2)\)/g)) {
  const buf = Buffer.from(
    await (await fetch(`${base}/_next/static/${m[1]}`)).arrayBuffer(),
  );
  css = css.replaceAll(`../${m[1]}`, `data:font/woff2;base64,${buf.toString("base64")}`);
  css = css.replaceAll(`/_next/static/${m[1]}`, `data:font/woff2;base64,${buf.toString("base64")}`);
}

// 3. Inline the SVG favicon
const iconSvg = await readFile("src/app/icon.svg", "utf8");
const favicon = `data:image/svg+xml,${encodeURIComponent(iconSvg)}`;

let snapshot = html;
// 4. Drop Next hydration machinery and resource hints (stylesheets handled in 5)
snapshot = snapshot.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
snapshot = snapshot.replace(
  /<link[^>]*rel="(?:preload|prefetch|preconnect|stylesheet|manifest)"[^>]*>/g,
  "",
);
// 5. Inject the inlined style + favicon before </head>
snapshot = snapshot.replace(
  "</head>",
  `  <style>\n${css}\n  </style>\n  <link rel="icon" href="${favicon}" type="image/svg+xml" sizes="any">\n</head>`,
);

await writeFile(out, snapshot);
const kb = (Buffer.byteLength(snapshot) / 1024).toFixed(0);
console.log(`Wrote ${out} (${kb} KB)`);
