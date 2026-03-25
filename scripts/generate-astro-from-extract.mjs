/**
 * Generates Astro pages from `.astro-extract/*.txt` (run extract-root-html.cjs first).
 */
import fs from "node:fs";
import path from "node:path";
import { load } from "cheerio";

const ROOT = path.resolve(import.meta.dirname, "..");
const EXTRACT_DIR = path.join(ROOT, ".astro-extract");
const PAGES_DIR = path.join(ROOT, "src", "pages");
const PARTIALS = path.join(ROOT, "src", "layouts", "partials");

const ROUTES = [
  { name: "services", file: "services.txt", title: "Services", desc: "Precision automation, purposeful strategy.", path: "/services" },
  { name: "why-argus", file: "why-argus.txt", title: "Why Argus", desc: "Why choose ArgusCX for human-agent teaming.", path: "/why-argus" },
  { name: "industries", file: "industries.txt", title: "Industries", desc: "Industry solutions for CX and operations.", path: "/industries" },
  { name: "technology", file: "technology.txt", title: "Technology", desc: "CX that runs on intelligence—human and digital.", path: "/technology" },
  { name: "about", file: "about.txt", title: "About Us", desc: "Mission, values, and the ArgusCX story.", path: "/about" },
  { name: "contact", file: "contact.txt", title: "Contact", desc: "Get in touch with ArgusCX.", path: "/contact" },
  { name: "get-started", file: "get-started.txt", title: "Book a Strategy Call", desc: "Schedule a strategy call with ArgusCX.", path: "/get-started" },
  { name: "careers", file: "careers.txt", title: "Careers", desc: "Careers at ArgusCX.", path: "/careers" },
  { name: "privacy", file: "privacy.txt", title: "Privacy Policy", desc: "ArgusCX privacy policy.", path: "/privacy" },
  { name: "terms", file: "terms.txt", title: "Terms of Service", desc: "ArgusCX terms of service.", path: "/terms" },
];

function fixNestedAnchorsHtml(html) {
  if (!html) return html;
  const $ = load(`<div id="fix-anchor-wrap">${html}</div>`, { decodeEntities: false }, false);
  let guard = 0;
  while ($("#fix-anchor-wrap a > a").length && guard++ < 500) {
    $("#fix-anchor-wrap a > a").each((_, el) => {
      const inner = $(el);
      const outer = inner.parent();
      const href = outer.attr("href");
      if (href && !inner.attr("href")) inner.attr("href", href);
      outer.replaceWith(inner);
    });
  }
  return $("#fix-anchor-wrap").html() || "";
}

function parseFragment(fragment) {
  return load(fragment, { decodeEntities: false }, false);
}

function extractShellParts(fragment) {
  const $ = parseFragment(fragment);
  const kids = $.root().children().toArray();
  if (kids.length < 2) return { notif: "", nav: "", footer: "", main: fragment };

  const notif = $(kids[0]).prop("outerHTML") || "";
  const app = $(kids[1]);
  const nav = app.children("nav").first().prop("outerHTML") || "";
  const footer = app.find("footer").last().prop("outerHTML") || "";

  const mainParts = [];
  app.children().each((_, el) => {
    const tag = el.tagName?.toLowerCase();
    if (tag === "nav" || tag === "footer") return;
    mainParts.push($(el).prop("outerHTML") || "");
  });
  const main = mainParts.join("");
  return { notif, nav, footer, main };
}

function extractHomeBody(fragment) {
  const $ = parseFragment(fragment);
  const kids = $.root().children().toArray();
  if (kids.length < 2) return fragment;
  return $(kids[1]).prop("outerHTML") || "";
}

function ensureDirs() {
  fs.mkdirSync(PARTIALS, { recursive: true });
  fs.mkdirSync(PAGES_DIR, { recursive: true });
}

function writePartials(servicesFragment) {
  const { notif, nav, footer } = extractShellParts(servicesFragment);
  fs.writeFileSync(path.join(PARTIALS, "notif.html"), notif, "utf8");
  fs.writeFileSync(path.join(PARTIALS, "nav.html"), fixNestedAnchorsHtml(nav), "utf8");
  fs.writeFileSync(path.join(PARTIALS, "footer.html"), fixNestedAnchorsHtml(footer), "utf8");
}

function writeInnerPageAstro(route) {
  const extractPath = path.join(EXTRACT_DIR, route.file);
  if (!fs.existsSync(extractPath)) {
    console.warn("Missing extract:", extractPath);
    return;
  }
  const raw = fs.readFileSync(extractPath, "utf8");
  const { main } = extractShellParts(raw);
  const mainFixed = fixNestedAnchorsHtml(main);
  const fragName = `${route.name}-main.html`;
  fs.writeFileSync(path.join(PARTIALS, fragName), mainFixed, "utf8");

  const esc = (s) => s.replace(/\\/g, "\\\\").replace(/"/g, '\\"');

  const astro = `---
import BaseLayout from "../layouts/BaseLayout.astro";
import mainHtml from "../layouts/partials/${fragName}?raw";
---

<BaseLayout title="${esc(route.title)}" description="${esc(route.desc)}" canonicalPath="${route.path}">
  <div set:html={mainHtml} />
</BaseLayout>
`;

  fs.writeFileSync(path.join(PAGES_DIR, `${route.name}.astro`), astro, "utf8");
}

function writeIndexAstro() {
  const p = path.join(EXTRACT_DIR, "index.txt");
  if (!fs.existsSync(p)) return;
  const raw = fs.readFileSync(p, "utf8");
  const body = fixNestedAnchorsHtml(extractHomeBody(raw));
  fs.writeFileSync(path.join(PARTIALS, "index-main.html"), body, "utf8");

  fs.writeFileSync(
    path.join(PAGES_DIR, "index.astro"),
    `---
import BaseLayout from "../layouts/BaseLayout.astro";
import homeHtml from "../layouts/partials/index-main.html?raw";
---

<BaseLayout
  title="Home | ArgusCX"
  description="ArgusCX: AI + human expertise for BPO and customer experience. Human-agent teaming for contact center and back-office."
  canonicalPath="/"
  plainBody={true}
>
  <div set:html={homeHtml} />
</BaseLayout>
`,
    "utf8",
  );
}

function writeExperiencePages() {
  for (const name of ["experience-red", "experience-blue"]) {
    const htmlPath = path.join(ROOT, `${name}.html`);
    if (!fs.existsSync(htmlPath)) continue;
    const raw = fs.readFileSync(htmlPath, "utf8");
    const astro = `---
export const prerender = true;
---
${raw}`;
    fs.writeFileSync(path.join(PAGES_DIR, `${name}.astro`), astro, "utf8");
  }
}

function main() {
  ensureDirs();
  const servicesPath = path.join(EXTRACT_DIR, "services.txt");
  if (!fs.existsSync(servicesPath)) {
    console.error("Run: node scripts/extract-root-html.cjs first");
    process.exit(1);
  }
  writePartials(fs.readFileSync(servicesPath, "utf8"));

  for (const r of ROUTES) writeInnerPageAstro(r);

  writeIndexAstro();
  writeExperiencePages();
  console.log("Generated src/pages/*.astro and src/layouts/partials/* from .astro-extract/");
}

main();
