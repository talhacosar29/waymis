import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://waymis.com.tr",
  trailingSlash: "never",
  integrations: [sitemap()],
  compressHTML: true,
});
