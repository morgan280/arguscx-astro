/**
 * Extract hydrated #root.innerHTML from the React SPA for Astro migration.
 * Serves dist/public locally and uses Puppeteer to capture rendered markup.
 *
 * Usage: node scripts/extract-root-html.cjs
 * Output: .astro-extract/<route>.html (raw innerHTML fragments)
 */
const fs = require("fs");
const path = require("path");
const http = require("http");
const { URL } = require("url");
const puppeteer = require("puppeteer");

const DIST_PUBLIC = path.resolve(__dirname, "..", "dist", "public");
const OUT_DIR = path.resolve(__dirname, "..", ".astro-extract");

const ROUTES = [
  "/",
  "/services",
  "/why-argus",
  "/industries",
  "/technology",
  "/about",
  "/contact",
  "/get-started",
  "/careers",
  "/privacy",
  "/terms",
];

function contentTypeFor(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".html") return "text/html; charset=utf-8";
  if (ext === ".js") return "text/javascript; charset=utf-8";
  if (ext === ".css") return "text/css; charset=utf-8";
  if (ext === ".png") return "image/png";
  if (ext === ".jpg" || ext === ".jpeg") return "image/jpeg";
  if (ext === ".svg") return "image/svg+xml";
  if (ext === ".webp") return "image/webp";
  return "application/octet-stream";
}

function safePathJoin(root, reqPath) {
  const cleaned = reqPath.split("?")[0].split("#")[0];
  const decoded = decodeURIComponent(cleaned);
  const joined = path.normalize(path.join(root, decoded));
  if (!joined.startsWith(root)) return null;
  return joined;
}

function resolveFilePath(urlPathname) {
  let p = safePathJoin(DIST_PUBLIC, urlPathname);
  if (!p) return null;
  if (fs.existsSync(p) && fs.statSync(p).isFile()) return p;

  const noSlash = urlPathname.replace(/^\/+/, "");
  if (noSlash) {
    const html = path.join(DIST_PUBLIC, `${noSlash}.html`);
    if (fs.existsSync(html) && fs.statSync(html).isFile()) return html;
  }

  const fallback = path.join(DIST_PUBLIC, "index.html");
  if (fs.existsSync(fallback)) return fallback;
  return null;
}

async function startStaticServer() {
  if (!fs.existsSync(DIST_PUBLIC)) {
    throw new Error(`Missing dist/public at ${DIST_PUBLIC}`);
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
    } catch {
      res.statusCode = 500;
      res.end("Server error");
    }
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  return { server, baseUrl: `http://127.0.0.1:${addr.port}` };
}

function outNameForRoute(route) {
  if (route === "/") return "index.txt";
  return `${route.replace(/^\//, "").replace(/\//g, "-")}.txt`;
}

async function extractRoute(page, baseUrl, route) {
  // Use clean paths (/services) so React Router matches. The static server maps
  // these to services.html via resolveFilePath (strip slash + .html).
  const url = `${baseUrl}${route === "/" ? "/" : route}`;
  await page.goto(url, { waitUntil: "networkidle0", timeout: 120000 });

  await page.waitForFunction(
    () => {
      const root = document.getElementById("root");
      if (!root) return false;
      return root.children.length > 0 || (root.textContent || "").trim().length > 20;
    },
    { timeout: 120000 },
  );

  await new Promise((r) => setTimeout(r, 400));

  const inner = await page.evaluate(() => {
    const root = document.getElementById("root");
    return root ? root.innerHTML : "";
  });

  return inner;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const { server, baseUrl } = await startStaticServer();
  console.log("Serving", DIST_PUBLIC, "at", baseUrl);

  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });

    for (const route of ROUTES) {
      const name = outNameForRoute(route);
      const target = path.join(OUT_DIR, name);
      const inner = await extractRoute(page, baseUrl, route);
      fs.writeFileSync(target, inner, "utf8");
      console.log("Wrote", path.relative(process.cwd(), target), `(${inner.length} chars)`);
    }
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }

  console.log("Done. Inspect .astro-extract/ then paste into Astro pages.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
