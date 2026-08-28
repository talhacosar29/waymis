import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://talhacosar29.github.io",
  base: "/waymis",
  integrations: [sitemap()],
  compressHTML: true,
});
