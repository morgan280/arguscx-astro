/**
 * Post-build: generate about.html, why.html, technology.html, industries.html, services.html, contact.html
 * from the built index.html so each route has a real HTML file (fix 404 on refresh).
 * Run after vite build: node scripts/generate-html-pages.cjs
 */
const fs = require("fs");
const path = require("path");

const BASE = "https://arguscx-site.vercel.app";
const OUT_DIR = path.resolve(__dirname, "..", "dist", "public");

const PAGES = [
  {
    file: "about.html",
    path: "/about",
    title: "About Us",
    description:
      "Learn about argusCX: BPO and customer experience reimagined. Human-agent teaming for contact center and back-office—mission, values, and why we exist.",
    keywords:
      "argusCX, about, BPO, customer experience, mission, company story, contact center, back-office",
  },
  {
    file: "why.html",
    path: "/why-argus",
    title: "Why Argus",
    description:
      "Why partner with argusCX? Human-agent teaming that delivers: clarity, accountability, continuous improvement, and innovation you can measure.",
    keywords:
      "argusCX, why argus, partner, BPO, CX, human-agent teaming, benefits, innovation",
  },
  {
    file: "technology.html",
    path: "/technology",
    title: "Technology",
    description:
      "argusCX technology: data and insights, CX transformation, and CX platform. AI, analytics, and human expertise for faster, smarter interactions.",
    keywords:
      "argusCX, technology, data insights, CX platform, AI, analytics, automation, customer experience",
  },
  {
    file: "industries.html",
    path: "/industries",
    title: "Industries Served",
    description:
      "BPO and CX built for your industry. argusCX serves automotive, banking, healthcare, insurance, retail, technology, telecom, travel, and more.",
    keywords:
      "argusCX, industries, BPO, CX, automotive, banking, healthcare, insurance, retail, verticals",
  },
  {
    file: "services.html",
    path: "/services",
    title: "Services",
    description:
      "Smarter services, better results. Administrative support, customer support, marketing, bookkeeping, and project management with AI + human experts.",
    keywords:
      "argusCX, services, BPO, administrative support, customer support, marketing, bookkeeping, project management",
  },
  {
    file: "contact.html",
    path: "/contact",
    title: "Contact",
    description:
      "Contact argusCX. Get in touch for BPO and customer experience solutions. We'll get back to you shortly.",
    keywords: "argusCX, contact, get started, BPO, customer experience, support",
  },
];

function escape(s) {
  return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

function replaceMeta(html, page) {
  const ogUrl = `${BASE}${page.path}`;
  const title = `${page.title} | ArgusCX`;
  const desc = escape(page.description);
  const kw = escape(page.keywords);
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
      /(<meta\s+property="og:image"[^>]*\/>)/i,
      `$1\n    <meta property="og:url" content="${ogUrl}" />`
    );
  }
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${title}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${desc}" />`
  );

  return out;
}

function main() {
  const indexPath = path.join(OUT_DIR, "index.html");
  if (!fs.existsSync(indexPath)) {
    console.error("Run after build: dist/public/index.html not found. Run: vite build");
    process.exit(1);
  }

  const html = fs.readFileSync(indexPath, "utf8");
  if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

  for (const page of PAGES) {
    const outHtml = replaceMeta(html, page);
    const outPath = path.join(OUT_DIR, page.file);
    fs.writeFileSync(outPath, outHtml);
    console.log("Wrote", page.file);
  }
  console.log("Done. Refresh /about, /why-argus, /technology, etc. will load the correct HTML.");
}

main();
