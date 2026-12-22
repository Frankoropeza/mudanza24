import { defineConfig, passthroughImageService } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://mudanza24.com.mx",
  integrations: [mdx(), sitemap()],
  compressHTML: true,
  build: { inlineStylesheets: "never" },
  image: { service: passthroughImageService() },
  markdown: {
    shikiConfig: {
      theme: "github-light",
    },
  },
});
