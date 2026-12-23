import type { Plugin } from "vite";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { imagetools } from "vite-imagetools";
import packageJson from "./package.json" with { type: "json" };

// Set by the deploy workflow for the develop branch, published at /dev/
const isDevelop = process.env.IS_DEVELOP === "true";

// Adds the version from package.json to the page: <html data-version="1.2.0">
// The develop version also gets a DEV badge and stays out of search engines
const htmlDetails = (): Plugin => ({
  name: "html-details",
  transformIndexHtml: (html) => {
    const environment = isDevelop ? ' data-environment="develop"' : "";
    const page = html.replace(
      "<html",
      `<html data-version="${packageJson.version}"${environment}`
    );

    return isDevelop
      ? page.replace(
          "</head>",
          '  <meta name="robots" content="noindex" />\n  </head>'
        )
      : page;
  },
});

export default defineConfig({
  base: isDevelop ? "/dev/" : "/",
  // imagetools compresses and resizes the images imported with ?w=...&format=...
  plugins: [react(), imagetools(), htmlDetails()],
  // Keeps the environment variable names used before Vite
  envPrefix: "REACT_APP_",
  server: { port: 3000 },
  build: { outDir: "build" },
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
  },
});
