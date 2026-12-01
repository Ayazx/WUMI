import { defineConfig } from "vite";
import fs from "node:fs";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    {
      // Living Ledger home becomes the site root; the SPA entry moves to /app.html
      apply: "build",
      closeBundle() {
        if (fs.existsSync("dist/index.html") && fs.existsSync("public/home.html")) {
          fs.renameSync("dist/index.html", "dist/app.html");
          fs.copyFileSync("public/home.html", "dist/index.html");
        }
      },
    },
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
