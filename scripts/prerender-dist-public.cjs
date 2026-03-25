/**
 * Prerender React SPA routes into static HTML for SEO.
 *
 * Workflow:
 *  1) Build shells/assets into dist/public
 *     rm -rf dist && npm run build && node scripts/generate-html-pages.cjs
 *  2) Run this script:
 *     node scripts/prerender-dist-public.cjs
 *
 * It will:
 *  - serve dist/public on a local ephemeral port
 *  - open each route in headless Chromium
 *  - wait for React to render into #root
 *  - write the final HTML back into dist/public/<route>.html (and index.html)
 */
const fs = require("fs");
const path = require("path");
const http = require("http");
const { URL } = require("url");
const puppeteer = require("puppeteer");

const DIST_PUBLIC = path.resolve(__dirname, "..", "dist", "public");

const ROUTES = [
  "/",
  "/services",
  "/why-argus",
  "/industries",
  "/technology",
  "/about",
  "/contact",
  "/careers",
  "/privacy",
  "/terms",
  "/experience-red",
  "/experience-blue",
];

function contentTypeFor(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  switch (ext) {
    case ".html":
      return "text/html; charset=utf-8";
    case ".js":
      return "text/javascript; charset=utf-8";
    case ".css":
      return "text/css; charset=utf-8";
    case ".png":
      return "image/png";
    case ".jpg":
    case ".jpeg":
      return "image/jpeg";
    case ".svg":
      return "image/svg+xml";
    case ".webp":
      return "image/webp";
    case ".gif":
      return "image/gif";
    case ".xml":
      return "application/xml; charset=utf-8";
    case ".txt":
      return "text/plain; charset=utf-8";
    case ".json":
      return "application/json; charset=utf-8";
    default:
      return "application/octet-stream";
  }
}

function safePathJoin(root, reqPath) {
  const cleaned = reqPath.split("?")[0].split("#")[0];
  const decoded = decodeURIComponent(cleaned);
  const joined = path.normalize(path.join(root, decoded));
  if (!joined.startsWith(root)) return null;
  return joined;
}

function resolveFilePath(urlPathname) {
  // Prefer exact file match
  let p = safePathJoin(DIST_PUBLIC, urlPathname);
  if (!p) return null;
  if (fs.existsSync(p) && fs.statSync(p).isFile()) return p;

  // Remove leading slash and try .html
  const noSlash = urlPathname.replace(/^\/+/, "");
  if (noSlash) {
    const html = path.join(DIST_PUBLIC, `${noSlash}.html`);
    if (fs.existsSync(html) && fs.statSync(html).isFile()) return html;
  }

  // Directory index.html
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) {
    const idx = path.join(p, "index.html");
    if (fs.existsSync(idx) && fs.statSync(idx).isFile()) return idx;
  }

  // Fallback to index.html for SPA routes
  const fallback = path.join(DIST_PUBLIC, "index.html");
  if (fs.existsSync(fallback)) return fallback;
  return null;
}

async function startStaticServer() {
  if (!fs.existsSync(DIST_PUBLIC)) {
    throw new Error(`Missing dist/public at ${DIST_PUBLIC}. Run build first.`);
  }

  const server = http.createServer((req, res) => {
    try {
      const u = new URL(req.url, "http://localhost");
      const filePath = resolveFilePath(u.pathname);
      if (!filePath) {
        res.statusCode = 404;
        res.end("Not Found");
        return;
      }
      const buf = fs.readFileSync(filePath);
      res.statusCode = 200;
      res.setHeader("Content-Type", contentTypeFor(filePath));
      res.end(buf);
    } catch (e) {
      res.statusCode = 500;
      res.end("Server error");
    }
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const baseUrl = `http://127.0.0.1:${addr.port}`;
  return { server, baseUrl };
}

function outFileForRoute(route) {
  if (route === "/") return path.join(DIST_PUBLIC, "index.html");
  // Save pretty route as route.html (matches our deployment approach)
  const name = route.replace(/^\//, "");
  return path.join(DIST_PUBLIC, `${name}.html`);
}

async function prerenderRoute(page, baseUrl, route) {
  const url = `${baseUrl}${route}`;
  await page.goto(url, { waitUntil: "networkidle0", timeout: 120000 });

  // Ensure React has populated #root with something real (not empty).
  await page.waitForFunction(() => {
    const root = document.getElementById("root");
    if (!root) return false;
    const txt = (root.textContent || "").trim();
    return root.children.length > 0 || txt.length > 0;
  }, { timeout: 120000 });

  // Small settle delay for late images/layout classes
  await new Promise((r) => setTimeout(r, 250));

  // Optional: strip script tags to prevent re-hydration (keeps pure HTML),
  // but we keep them by default so the site still works if JS is needed.
  const html = await page.content();
  const outPath = outFileForRoute(route);
  fs.writeFileSync(outPath, html);
  return outPath;
}

async function main() {
  const { server, baseUrl } = await startStaticServer();
  console.log("Serving", DIST_PUBLIC, "at", baseUrl);

  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const page = await browser.newPage();
    // Reduce flakiness with consistent viewport
    await page.setViewport({ width: 1440, height: 900 });

    for (const route of ROUTES) {
      const outPath = await prerenderRoute(page, baseUrl, route);
      console.log("Prerendered", route, "→", path.relative(process.cwd(), outPath));
    }
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }

  console.log("Done.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

