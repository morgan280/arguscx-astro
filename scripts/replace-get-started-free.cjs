/* Replace 'Get Started Free' everywhere it ships.
   Safe: only swaps visible text, leaves links/styles intact. */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");

const targets = [
  path.join(ROOT, "assets", "index-DuTVTINJ.js"),
  path.join(ROOT, "dist", "public", "assets", "index-DuTVTINJ.js"),
];

const FROM = "Get Started Free";
const TO = "Book a Strategy Call";

for (const file of targets) {
  if (!fs.existsSync(file)) continue;
  const before = fs.readFileSync(file, "utf8");
  const count = (before.match(new RegExp(FROM.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")) || []).length;
  if (count === 0) {
    console.log(`[skip] ${path.relative(ROOT, file)}: no matches`);
    continue;
  }
  const after = before.split(FROM).join(TO);
  fs.writeFileSync(file, after);
  console.log(`[ok] ${path.relative(ROOT, file)}: replaced ${count}`);
}

