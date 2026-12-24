import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import pagefind from "@fshowalter/astro-pagefind";
import tailwindcss from "@tailwindcss/vite";
import compressor from "astro-compressor";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  build: {
    inlineStylesheets: "always",
  },
  devToolbar: {
    enabled: false,
  },
  image: {
    service: {
      config: {
        kernel: "mks2021",
      },
      entrypoint: "astro/assets/services/sharp",
    },
  },
  integrations: [
    react(),
    sitemap({
      filter: (page) => page !== "https://www.frankshowalter.com/gone/",
    }),
    pagefind(),
    compressor(),
  ],
  site: "https://www.frankshowalter.com",
  trailingSlash: "always",
  vite: {
    optimizeDeps: {
      exclude: ["fsevents", "@takumi-rs/core"],
    },
    plugins: [tailwindcss()],
    server: {
      // Search merges the movielog and booklog indexes, which Netlify proxies
      // in production (public/netlify.toml). Mirror that under astro dev.
      proxy: {
        "/pagefind-booklog": {
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/pagefind-booklog/, "/pagefind"),
          target: "https://www.franksbooklog.com",
        },
        "/pagefind-movielog": {
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/pagefind-movielog/, "/pagefind"),
          target: "https://www.franksmovielog.com",
        },
      },
    },
  },
});
