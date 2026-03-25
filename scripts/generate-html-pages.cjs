/**
 * Post-build: generate about.html, why-argus.html, technology.html, industries.html,
 * services.html, contact.html, careers.html, privacy.html, terms.html from dist/public/index.html (correct asset hashes).
 * Sets arguscx.com SEO: og:url, og:image, twitter:image, canonical, optional H1.
 * Run after vite build: node scripts/generate-html-pages.cjs
 */
const fs = require("fs");
const path = require("path");

const BASE = "https://arguscx.com";
const OG_IMAGE = `${BASE}/images/arguscx-logo-transparent.png`;
const OUT_DIR = path.resolve(__dirname, "..", "dist", "public");
const ROOT_DIR = path.resolve(__dirname, "..");

const PAGES = [
  {
    file: "about.html",
    canonical: "https://arguscx.com/about.html",
    title: "About Us",
    h1: "About argusCX",
    description:
      "Learn about argusCX: BPO and customer experience reimagined. Human-agent teaming for contact center and back-office—mission, values, and why we exist.",
    keywords:
      "argusCX, about, BPO, customer experience, mission, company story, contact center, back-office",
  },
  {
    file: "why-argus.html",
    canonical: "https://arguscx.com/why-argus.html",
    title: "Why Argus",
    description:
      "Why partner with argusCX? Human-agent teaming that delivers: clarity, accountability, continuous improvement, and innovation you can measure.",
    keywords:
      "argusCX, why argus, partner, BPO, CX, human-agent teaming, benefits, innovation",
  },
  {
    file: "technology.html",
    canonical: "https://arguscx.com/technology.html",
    title: "Technology",
    description:
      "argusCX technology: data and insights, CX transformation, and CX platform. AI, analytics, and human expertise for faster, smarter interactions.",
    keywords:
      "argusCX, technology, data insights, CX platform, AI, analytics, automation, customer experience",
  },
  {
    file: "industries.html",
    canonical: "https://arguscx.com/industries.html",
    title: "Industries Served",
    h1: "Industries Served",
    description:
      "BPO and CX built for your industry. argusCX serves automotive, banking, healthcare, insurance, retail, technology, telecom, travel, and more.",
    keywords:
      "argusCX, industries, BPO, CX, automotive, banking, healthcare, insurance, retail, verticals",
  },
  {
    file: "services.html",
    canonical: "https://arguscx.com/services.html",
    title: "Services",
    description:
      "Precision automation, purposeful strategy. Administrative support, customer support, marketing, bookkeeping, and project management with AI + human experts.",
    keywords:
      "argusCX, services, BPO, administrative support, customer support, marketing, bookkeeping, project management",
  },
  {
    file: "contact.html",
    canonical: "https://arguscx.com/contact.html",
    title: "Contact",
    description:
      "Contact argusCX. Get in touch for BPO and customer experience solutions. We'll get back to you shortly.",
    keywords: "argusCX, contact, get started, BPO, customer experience, support",
  },
  {
    file: "get-started.html",
    canonical: "https://arguscx.com/get-started.html",
    title: "Book a Strategy Call",
    description:
      "Get started with argusCX. Tell us about your needs and we'll reach out to build your hybrid AI + human team.",
    keywords: "argusCX, get started, BPO, customer experience, contact, signup",
  },
  {
    file: "careers.html",
    canonical: "https://arguscx.com/careers.html",
    title: "Careers",
    description:
      "Build your career in BPO and CX at argusCX. Join a team at the intersection of technology and human connection.",
    keywords: "argusCX, careers, BPO jobs, CX careers, customer experience jobs",
  },
  {
    file: "privacy.html",
    canonical: "https://arguscx.com/privacy.html",
    title: "Privacy Policy",
    description:
      "argusCX privacy policy: how we collect, use, and protect your information.",
    keywords: "argusCX, privacy policy, data protection",
  },
  {
    file: "terms.html",
    canonical: "https://arguscx.com/terms.html",
    title: "Terms of Service",
    description:
      "argusCX terms of service: rules and conditions for using our website and services.",
    keywords: "argusCX, terms of service, legal",
  },
];

function escapeAttr(s) {
  return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

function escapeHtml(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/"/g, "&quot;");
}

function replaceMeta(html, page) {
  const title = `${page.title} | ArgusCX`;
  const desc = escapeAttr(page.description);
  const kw = escapeAttr(page.keywords);
  const ogUrl = page.canonical;
  let out = html;

  out = out.replace(/<title>[^<]*<\/title>/i, `<title>${title}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${desc}" />`
  );
  out = out.replace(
    /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="keywords" content="${kw}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${title}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${desc}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${ogUrl}" />`
  );
  if (!out.includes('property="og:url"')) {
    out = out.replace(
      /(<meta\s+property="og:image"[^>]*\/?>)/i,
      `$1\n    <meta property="og:url" content="${ogUrl}" />`
    );
  }
  out = out.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${OG_IMAGE}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${title}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${desc}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`
  );

  return out;
}

function ensureCanonical(html, href) {
  if (/<link\s+rel="canonical"/i.test(html)) {
    return html.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${href}" />`
    );
  }
  return html.replace(
    /<\/head>/i,
    `    <link rel="canonical" href="${href}" />\n  </head>`
  );
}

function ensureOgImageAbsolute(html) {
  return html
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${OG_IMAGE}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${OG_IMAGE}" />`
    );
}

function ensureFaviconLogo(html) {
  return html.replace(
    /<link\s+rel="icon"[^>]*>/gi,
    `<link rel="icon" href="/images/arguscx-logo-transparent.png" />`
  );
}

function injectSrOnlyH1(html, h1Text) {
  if (!h1Text) return html;
  if (/<h1[\s>]/i.test(html)) return html;
  return html.replace(
    /<body([^>]*)>/i,
    `<body$1>\n    <h1 class="sr-only">${escapeHtml(h1Text)}</h1>`
  );
}

/** Remove home H1 so subpages can inject their own (safe if script runs twice). */
function stripSrOnlyH1(html) {
  return html.replace(/\s*<h1 class="sr-only">[\s\S]*?<\/h1>\s*/i, "\n");
}

/** Organization JSON-LD belongs on homepage only. */
function stripJsonLd(html) {
  return html.replace(
    /\s*<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi,
    "\n"
  );
}

function templateForSubpages(html) {
  return stripJsonLd(stripSrOnlyH1(html));
}

function patchIndexHomeSeo(html) {
  let out = html;
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${BASE}/" />`
  );
  if (!out.includes('property="og:url"')) {
    out = out.replace(
      /(<meta\s+property="og:image"[^>]*\/?>)/i,
      `$1\n    <meta property="og:url" content="${BASE}/" />`
    );
  }
  out = ensureOgImageAbsolute(out);
  out = ensureCanonical(out, `${BASE}/`);
  out = ensureFaviconLogo(out);
  if (!out.includes("application/ld+json")) {
    const ld = `    <script type="application/ld+json">\n      {"@context":"https://schema.org","@type":"Organization","name":"argusCX","url":"https://arguscx.com","logo":"https://arguscx.com/images/arguscx-logo-transparent.png","description":"AI-powered customer experience and human-agent teaming solutions","sameAs":[]}\n    </script>\n`;
    out = out.replace(/<\/head>/i, `${ld}  </head>`);
  }
  out = injectSrOnlyH1(
    out,
    "argusCX — The Unified Operating System for Work"
  );

  // If the server ever serves index.html for a "*.html" URL (cache/rewrite edge-case),
  // normalize to the clean route so the correct static shell rewrite can apply.
  // Example: /services.html -> /services
  if (!out.includes("normalize to the clean route")) {
    const redirectScript =
      `\n    <script>\n` +
      `(function () {\n` +
      `  // normalize to the clean route\n` +
      `  var p = window.location && window.location.pathname;\n` +
      `  if (p && p !== "/index.html" && /\\.html$/i.test(p)) {\n` +
      `    window.location.replace(p.replace(/\\.html$/i, ""));\n` +
      `  }\n` +
      `})();\n` +
      `</script>\n`;

    // Insert right after the root mount so it runs early.
    out = out.replace(
      /<div id="root"><\/div>/i,
      `<div id="root"></div>${redirectScript}`
    );
  }
  return out;
}

function copyFileIfExists(fromAbs, toAbs) {
  if (!fs.existsSync(fromAbs)) return false;
  fs.mkdirSync(path.dirname(toAbs), { recursive: true });
  fs.copyFileSync(fromAbs, toAbs);
  return true;
}

function copyDirRecursive(fromAbs, toAbs) {
  if (!fs.existsSync(fromAbs)) return false;
  const stat = fs.statSync(fromAbs);
  if (!stat.isDirectory()) return false;
  fs.mkdirSync(toAbs, { recursive: true });
  for (const entry of fs.readdirSync(fromAbs, { withFileTypes: true })) {
    const src = path.join(fromAbs, entry.name);
    const dst = path.join(toAbs, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(src, dst);
    } else if (entry.isFile()) {
      fs.copyFileSync(src, dst);
    }
  }
  return true;
}

function main() {
  const indexPath = path.join(OUT_DIR, "index.html");
  if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

  // Prefer dist/public/index.html (vite output). If missing (e.g., astro build),
  // fall back to the repo-root index.html so `dist/public` can still be served.
  const templateIndexPath = fs.existsSync(indexPath)
    ? indexPath
    : path.join(ROOT_DIR, "index.html");

  const rawTemplate = fs.readFileSync(templateIndexPath, "utf8");
  const indexHtml = patchIndexHomeSeo(rawTemplate);
  fs.writeFileSync(indexPath, indexHtml);
  console.log("Patched dist/public/index.html (home SEO + JSON-LD + H1)");

  // Ensure static assets exist in dist/public for local serving and Vercel output.
  // - images/ is referenced by pages and OG tags
  // - inner-pages-dark.css is referenced by dist/public/*.html (legacy)
  // - assets/ contains the built JS/CSS bundles when not produced by a build step
  copyDirRecursive(path.join(ROOT_DIR, "assets"), path.join(OUT_DIR, "assets"));
  copyDirRecursive(path.join(ROOT_DIR, "images"), path.join(OUT_DIR, "images"));
  copyFileIfExists(
    path.join(ROOT_DIR, "public", "inner-pages-dark.css"),
    path.join(OUT_DIR, "inner-pages-dark.css")
  );

  // Experience pages are static HTML routes (not generated from index.html).
  copyFileIfExists(
    path.join(ROOT_DIR, "experience-red.html"),
    path.join(OUT_DIR, "experience-red.html")
  );
  copyFileIfExists(
    path.join(ROOT_DIR, "experience-blue.html"),
    path.join(OUT_DIR, "experience-blue.html")
  );

  for (const page of PAGES) {
    // Use the repo-root HTML shell for each page so its hero/background/scripts
    // are preserved in `dist/public/*` (important for first-load correctness).
    const pageTemplatePath = path.resolve(__dirname, "..", page.file);
    const pageTemplate = fs.existsSync(pageTemplatePath)
      ? fs.readFileSync(pageTemplatePath, "utf8")
      : templateForSubpages(rawTemplate);

    let outHtml = replaceMeta(pageTemplate, page);
    outHtml = ensureCanonical(outHtml, page.canonical);
    outHtml = ensureOgImageAbsolute(outHtml);
    outHtml = ensureFaviconLogo(outHtml);
    outHtml = injectSrOnlyH1(outHtml, page.h1);
    const outPath = path.join(OUT_DIR, page.file);
    fs.writeFileSync(outPath, outHtml);
    console.log("Wrote", page.file);
  }

  const robots = `User-agent: *\nAllow: /\nSitemap: https://arguscx.com/sitemap.xml\n`;
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://arguscx.com/</loc><priority>1.0</priority></url>\n  <url><loc>https://arguscx.com/services.html</loc><priority>0.9</priority></url>\n  <url><loc>https://arguscx.com/why-argus.html</loc><priority>0.85</priority></url>\n  <url><loc>https://arguscx.com/about.html</loc><priority>0.8</priority></url>\n  <url><loc>https://arguscx.com/industries.html</loc><priority>0.8</priority></url>\n  <url><loc>https://arguscx.com/technology.html</loc><priority>0.8</priority></url>\n  <url><loc>https://arguscx.com/contact.html</loc><priority>0.7</priority></url>\n  <url><loc>https://arguscx.com/get-started.html</loc><priority>0.75</priority></url>\n  <url><loc>https://arguscx.com/careers.html</loc><priority>0.65</priority></url>\n  <url><loc>https://arguscx.com/privacy.html</loc><priority>0.4</priority></url>\n  <url><loc>https://arguscx.com/terms.html</loc><priority>0.4</priority></url>\n</urlset>\n`;
  fs.writeFileSync(path.join(OUT_DIR, "robots.txt"), robots);
  fs.writeFileSync(path.join(OUT_DIR, "sitemap.xml"), sitemap);
  console.log("Wrote dist/public/robots.txt, dist/public/sitemap.xml");

  console.log("Done.");
}

main();
