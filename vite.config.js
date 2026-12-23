import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import packageJson from "./package.json" with { type: "json" };

// Adds the version from package.json to the page: <html data-version="1.2.0">
const htmlVersion = () => ({
  name: "html-version",
  transformIndexHtml: (html) =>
    html.replace("<html", `<html data-version="${packageJson.version}"`),
});

export default defineConfig({
  plugins: [react(), htmlVersion()],
  // Keeps the environment variable names used before Vite
  envPrefix: "REACT_APP_",
  server: { port: 3000 },
  build: { outDir: "build" },
});
