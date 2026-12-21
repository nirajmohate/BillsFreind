// Post-build step: turns the single-page build into one static HTML file per route so every
// page ships with its own <title>, meta description, canonical URL, Open Graph / Twitter tags,
// JSON-LD and crawlable <noscript> content — with zero runtime cost for visitors.
// Also (re)generates sitemap.xml, robots.txt and the 404 page.
//
// Route metadata comes from src/lib/{tools,seo,site}.ts through Vite's SSR loader, so adding a
// new preset to tools.ts automatically adds its page, sitemap entry and meta tags.

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const jsonForHtml = (o) => JSON.stringify(o).replace(/</g, "\\u003c").replace(/\u2028|\u2029/g, "");

const server = await createServer({
  root,
  logLevel: "error",
  appType: "custom",
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true, include: [] },
});

try {
  const { TOOL_PRESETS } = await server.ssrLoadModule("/src/lib/tools.ts");
  const seo = await server.ssrLoadModule("/src/lib/seo.ts");
  const { SITE_URL, SITE_NAME, OG_IMAGE_PATH, OG_IMAGE_ALT } = await server.ssrLoadModule("/src/lib/site.ts");
  const { PAGE_META, toolJsonLd, homeJsonLd, toolFaqs, toolSteps, HOME_FAQS, withArticle, blogIndexJsonLd, postJsonLd } = seo;
  const blog = await server.ssrLoadModule("/src/lib/blog.ts");
  const { TOOL_GUIDES } = await server.ssrLoadModule("/src/lib/toolGuides.ts");
  const { TOOL_SCENARIOS } = await server.ssrLoadModule("/src/lib/toolScenarios.ts");
  const { PAGE_CONTENT } = await server.ssrLoadModule("/src/lib/pageContent.ts");
  const { TOOL_EXTRAS } = await server.ssrLoadModule("/src/lib/toolExtras.ts");
  const { DocAnatomy } = await server.ssrLoadModule("/src/components/ToolInfographics.tsx");
  const { BLOG_POSTS, BLOG_AUTHOR, bodyHtml, postPath, readingMinutes, otherPosts } = blog;

  const template = await fs.readFile(path.join(dist, "index.html"), "utf8");

  // Preload the two fonts every page paints with (hashed names change per build).
  const assets = await fs.readdir(path.join(dist, "assets"));
  const preload = ["plus-jakarta-sans-latin-wght-normal", "outfit-latin-wght-normal", "jetbrains-mono-latin-wght-normal"]
    .map((k) => assets.find((f) => f.startsWith(k) && f.endsWith(".woff2")))
    .filter(Boolean)
    .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
    .join("\n    ");

  const abs = (p) => `${SITE_URL}${p}`;
  const image = abs(OG_IMAGE_PATH);

  function headBlock({ title, description, path: p, noindex, jsonLd, ogType = "website", published }) {
    const url = abs(p === "/" ? "/" : p);
    const robots = noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large, max-snippet:-1";
    const lines = [
      `<meta name="description" content="${esc(description)}" />`,
      `<meta name="robots" content="${robots}" />`,
      noindex ? "" : `<link rel="canonical" href="${esc(url)}" />`,
      `<meta property="og:type" content="${ogType}" />`,
      published ? `<meta property="article:published_time" content="${esc(published)}" />` : "",
      `<meta property="og:site_name" content="${esc(SITE_NAME)}" />`,
      `<meta property="og:locale" content="en_IN" />`,
      `<meta property="og:title" content="${esc(title)}" />`,
      `<meta property="og:description" content="${esc(description)}" />`,
      `<meta property="og:url" content="${esc(url)}" />`,
      `<meta property="og:image" content="${esc(image)}" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="${esc(OG_IMAGE_ALT)}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${esc(title)}" />`,
      `<meta name="twitter:description" content="${esc(description)}" />`,
      `<meta name="twitter:image" content="${esc(image)}" />`,
      `<meta name="twitter:image:alt" content="${esc(OG_IMAGE_ALT)}" />`,
      ...(jsonLd ?? []).map((o) => `<script type="application/ld+json" data-bf-jsonld="1">${jsonForHtml(o)}</script>`),
      preload,
    ];
    return lines.filter(Boolean).join("\n    ");
  }

  const navLinks = [
    ...TOOL_PRESETS.map((t) => `<li><a href="/${t.id}">${esc(t.name)}</a></li>`),
    `<li><a href="/upi-qr">UPI QR code generator</a></li>`,
    `<li><a href="/blog">Blog</a></li>`,
    `<li><a href="/about">About</a></li>`,
    `<li><a href="/contact">Contact</a></li>`,
    `<li><a href="/privacy">Privacy policy</a></li>`,
    `<li><a href="/terms">Terms of service</a></li>`,
    `<li><a href="/disclaimer">Disclaimer</a></li>`,
  ].join("");

  // Crawlable static content. It is written INTO <div id="root"> (not just <noscript>) so crawlers
  // that read raw HTML without running JavaScript — Bing's URL Inspection, social scrapers — see a real
  // <h1>, text and links. React's createRoot() replaces it as soon as the app loads.
  function noscriptBlock({ h1, description, extra = "" }) {
    return `<main data-prerender="1">
        <h1>${esc(h1)}</h1>
        <p>${esc(description)}</p>
        ${extra}
        <nav aria-label="All generators"><p>Free bill and invoice generators:</p><ul>${navLinks}</ul></nav>
      </main>`;
  }

  function longFormHtml(id) {
    const c = PAGE_CONTENT[id];
    if (!c) return "";
    return `<section><h2>${esc(c.title)}</h2>` + c.sections.map((s) =>
      `<h3>${esc(s.h)}</h3>` + (s.p || []).map((t) => `<p>${esc(t)}</p>`).join("") +
      (s.list ? `<ul>${s.list.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : "") +
      (s.table ? `<table><thead><tr>${s.table.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${s.table.rows.map((r) => `<tr>${r.map((c2) => `<td>${esc(c2)}</td>`).join("")}</tr>`).join("")}</tbody></table>` : "")
    ).join("") + `</section>`;
  }

  function render(meta, content) {
    return template
      .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(meta.title)}</title>`)
      .replace(/<!--seo-head-->[\s\S]*?<!--\/seo-head-->/, () => headBlock(meta))
      .replace('<div id="root"></div>', () => `<div id="root">${content}</div>`);
  }

  async function write(route, html) {
    const file = route === "/" ? path.join(dist, "index.html") : path.join(dist, route.replace(/^\//, ""), "index.html");
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, html);
  }

  const pages = [];

  // Home
  const home = PAGE_META.home;
  await write("/", render(
    { ...home, jsonLd: homeJsonLd() },
    noscriptBlock({
      h1: "Free invoice & bill generator, done in under a minute.",
      description: home.description,
      extra: longFormHtml("home") + `<h2>Frequently asked questions</h2>${HOME_FAQS.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}`,
    }),
  ));
  pages.push({ loc: "/", changefreq: home.changefreq, priority: home.priority });

  // Generators
  TOOL_PRESETS.forEach((t, i) => {
    pages.push({ loc: `/${t.id}`, changefreq: "monthly", priority: i < 3 ? 0.9 : 0.8 });
  });
  await Promise.all(
    TOOL_PRESETS.map((t) => {
      const meta = { title: t.seoTitle, description: t.seoDescription, path: `/${t.id}` };
      const g = TOOL_GUIDES[t.id];
      const guideHtml = g
        ? `<h2>About this ${esc(t.docTitle.toLowerCase())} generator</h2><p>${esc(g.intro)}</p>` +
          `<h3>When to use it</h3><ul>${g.whenToUse.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` +
          `<h3>What the fields mean</h3><ul>${g.fields.map((f) => `<li><strong>${esc(f.name)}:</strong> ${esc(f.meaning)}</li>`).join("")}</ul>` +
          `<h3>${esc(g.example.title)}</h3><table><thead><tr>${g.example.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${g.example.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table><p>${esc(g.example.note)}</p>` +
          renderToStaticMarkup(React.createElement(DocAnatomy, { preset: t })) +
          `<h3>Tips</h3><ul>${g.tips.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` +
          (TOOL_SCENARIOS[t.id] ? `<h3>Real-world examples</h3>${TOOL_SCENARIOS[t.id].map((x) => `<h4>${esc(x.title)}</h4><p>${esc(x.text)}</p>`).join("")}` : "") +
          (TOOL_EXTRAS[t.id]
            ? `<h3>Common mistakes to avoid</h3><ul>${TOOL_EXTRAS[t.id].mistakes.map((m) => `<li><strong>${esc(m.title)}:</strong> ${esc(m.text)}</li>`).join("")}</ul>` +
              `<h3>Check before you send</h3><ul>${TOOL_EXTRAS[t.id].checklist.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>`
            : "")
        : "";
      const extra = guideHtml + `<h2>How to create ${esc(withArticle(t.name.toLowerCase()))} online</h2><ol>${toolSteps(t).map((s) => `<li>${esc(s)}</li>`).join("")}</ol>` +
        `<h2>FAQ</h2>${toolFaqs(t).map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}`;
      return write(meta.path, render({ ...meta, jsonLd: toolJsonLd(t) }, noscriptBlock({ h1: t.name, description: t.description, extra })));
    }),
  );

  // Blog index + posts
  const bm = PAGE_META.blog;
  await write(bm.path, render(
    { ...bm, jsonLd: blogIndexJsonLd() },
    noscriptBlock({
      h1: "Billing guides for Indian businesses",
      description: bm.description,
      extra: longFormHtml("blog") + `<ul>${BLOG_POSTS.map((p) => `<li><a href="${postPath(p)}">${esc(p.title)}</a> — ${esc(p.excerpt)}</li>`).join("")}</ul>`,
    }),
  ));
  pages.push({ loc: bm.path, changefreq: bm.changefreq, priority: bm.priority, lastmod: BLOG_POSTS.map((p) => p.updated).sort().pop() });
  for (const p of BLOG_POSTS) {
    const meta = { title: p.seoTitle, description: p.description, path: postPath(p), ogType: "article", published: p.published, jsonLd: postJsonLd(p) };
    const article = `<article>${bodyHtml(p)}<h2>Frequently asked questions</h2>${p.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}<h2>Related guides</h2><ul>${otherPosts(p.slug, 4).map((o) => `<li><a href="${postPath(o)}">${esc(o.title)}</a></li>`).join("")}</ul><p>By ${esc(BLOG_AUTHOR)}, Founder of BillsFreind · ${esc(p.published)} · ${readingMinutes(p)} min read</p></article>`;
    await write(meta.path, render(meta, noscriptBlock({ h1: p.title, description: p.excerpt, extra: article })));
    pages.push({ loc: meta.path, changefreq: "monthly", priority: 0.8, lastmod: p.updated });
  }

  // Static pages
  for (const key of ["upiQr", "about", "contact", "privacy", "terms", "disclaimer", "dashboard"]) {
    const m = PAGE_META[key];
    await write(m.path, render(m, noscriptBlock({ h1: m.title.split(" | ")[0], description: m.description, extra: longFormHtml(key) })));
    if (!m.noindex) pages.push({ loc: m.path, changefreq: m.changefreq, priority: m.priority });
  }

  // 404 (served by Vercel / nginx for unknown URLs, with a real 404 status)
  const nf = PAGE_META.notFound;
  await fs.writeFile(
    path.join(dist, "404.html"),
    render(nf, noscriptBlock({ h1: "Page not found (404)", description: nf.description })),
  );

  // sitemap.xml
  const today = new Date().toISOString().slice(0, 10);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map((p) => `  <url>\n    <loc>${esc(abs(p.loc))}</loc>\n    <lastmod>${p.lastmod ?? today}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>\n  </url>`)
  .join("\n")}
</urlset>
`;

  // robots.txt
  const robots = `# BillsFreind — robots.txt
User-agent: *
Allow: /
Disallow: /dashboard
Disallow: /editor/
Disallow: /*?doc=

Sitemap: ${abs("/sitemap.xml")}
`;

  for (const dir of [dist, path.join(root, "public")]) {
    await fs.writeFile(path.join(dir, "sitemap.xml"), sitemap);
    await fs.writeFile(path.join(dir, "robots.txt"), robots);
  }

  console.log(`prerender: ${pages.length + 1} pages + 404 written, sitemap has ${pages.length} URLs (${SITE_URL})`);
} finally {
  await server.close();
}
