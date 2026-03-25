import { defineConfig } from "astro/config";

// Static site: npm run build → dist/
export default defineConfig({
  output: "static",
  outDir: "dist",
  site: "https://arguscx.com",
  compressHTML: true,
  build: {
    format: "directory",
    assets: "_astro",
  },
});
