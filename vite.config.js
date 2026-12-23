import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Keeps the environment variable names used before Vite
  envPrefix: "REACT_APP_",
  server: { port: 3000 },
  build: { outDir: "build" },
});
