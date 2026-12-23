import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import fs from "fs";
import path from "path";
import { componentTagger } from "lovable-tagger";

// GitHub Pages only serves files that exist, so each page in src/App.tsx needs its own copy of
// index.html to open directly. 404.html covers any other address and lets the app show "not found".
const PAGES = ["research", "enterprise-solutions", "ai-solutions", "contact", "simulation", "marketing-portal", "404"];

const pageFiles = () => ({
  name: "page-files",
  apply: "build" as const,
  closeBundle() {
    for (const page of PAGES) fs.copyFileSync("dist/index.html", `dist/${page}.html`);
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  base: "/",
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), pageFiles(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
