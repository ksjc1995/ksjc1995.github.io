import { defineConfig } from "vite";

// Vite compiles JSX itself; no React plugin is needed for this single-page site.
export default defineConfig({
  build: { outDir: "build" },
});
