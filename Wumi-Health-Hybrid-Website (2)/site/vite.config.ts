import { defineConfig, type Plugin, type PreviewServer, type ViteDevServer } from "vite";
import fs from "node:fs";
import { createHash } from "node:crypto";
import react from "@vitejs/plugin-react-swc";
import path from "node:path";
import { componentTagger } from "lovable-tagger";

const publicPages = new Map([
  ["/", "home"], ["/security", "security"], ["/about", "about"],
  ["/contact", "contact"], ["/request-demo", "request-demo"], ["/404", "404"],
]);
const aliases = new Map([
  ["/product", "/#product"],
  ["/demo", "/request-demo"],
  ["/signin", "https://app.wumihealth.com/login"],
  ["/signup", "https://app.wumihealth.com/register"],
  ["/login", "https://app.wumihealth.com/login"],
  ["/app", "https://app.wumihealth.com/"],
  ["/portal", "https://app.wumihealth.com/"],
]);
const spaRoutes = new Set(["/auth/callback", "/admin/access-requests"]);
const source = path.resolve(__dirname, "public");

function renderPage(name: string) {
  let html = fs.readFileSync(path.join(source, name + ".html"), "utf8");
  for (const tag of ["header", "footer"]) {
    let template = fs.readFileSync(path.join(source, "assets", "shell-" + tag + ".html"), "utf8");
    if (tag === "header") {
      const current = 'data-page="' + name + '"';
      template = template.replace(current, current + ' aria-current="page"');
    } else template = template.replace(/©\s*\d{4}/, "© " + new Date().getFullYear());
    const slot = new RegExp("(<" + tag + "\\b[^>]*\\bdata-wumi-" + tag + "[^>]*>)\\s*(</" + tag + ">)", "i");
    html = html.replace(slot, (_, start: string, end: string) => start + template + end);
  }
  // The marketing pages are served as straight HTML. A content revision lets a
  // visitor returning to the same preview URL pick up changed interactions.
  return html.replace(/\b(src|href)="(\/assets\/[\w.-]+\.(?:css|js))"/g,
    (_, attribute, url) => {
      const content = fs.readFileSync(path.join(source, url.slice(1)));
      const revision = createHash("sha256").update(content).digest("hex").slice(0, 12);
      return attribute + '="' + url + '?v=' + revision + '"';
    });
}

function writePrettyFile(out: string, route: string, html: string) {
  const dir = path.join(out, route.slice(1));
  fs.mkdirSync(dir, {recursive:true});
  fs.writeFileSync(path.join(dir, "index.html"), html);
}

// The host sends real redirects. Ordinary static hosts also get a usable link.
function redirectPage(destination: string) {
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex">' +
    '<meta http-equiv="refresh" content="0;url=' + destination + '"><title>Continue to Wumi Health</title>' +
    '</head><body><p><a href="' + destination + '">Continue to Wumi Health</a></p></body></html>';
}

function marketingPages(): Plugin {
  let out = "";
  let isBuild = false;
  function serve(server: ViteDevServer | PreviewServer, built: boolean) {
    server.middlewares.use((req, res, next) => {
      if (!req.url || !["GET", "HEAD"].includes(req.method || "")) return next();
      const pathname = req.url.split("?")[0].replace(/\/$/, "") || "/";
      const route = pathname.replace(/\/index\.html$/, "").replace(/\.html$/, "") || "/";
      if (pathname === "/app.html") {
        if (!built) req.url = "/index.html";
        return next();
      }
      const alias = aliases.get(route);
      if (alias || pathname.startsWith("/app/")) {
        res.writeHead(302, {Location: alias ?? "https://app.wumihealth.com" + pathname.slice(4)});
        return res.end();
      }
      if (spaRoutes.has(route)) {
        req.url = built ? "/app.html" : "/index.html";
        return next();
      }
      const name = publicPages.get(route) || (route === "/home" || route === "/index" ? "home" : undefined);
      if (!name && ((pathname.includes(".") && !pathname.endsWith(".html")) || pathname.startsWith("/@") || pathname.startsWith("/__"))) return next();
      const view = name || "404";
      const html = built ? fs.readFileSync(path.join(out, view + ".html"), "utf8") : renderPage(view);
      res.writeHead(view === "404" ? 404 : 200, {"Content-Type":"text/html; charset=utf-8"});
      res.end(req.method === "HEAD" ? undefined : html);
    });
  }
  return {
    name: "wumi-marketing-pages",
    configResolved(config) {
      out = path.resolve(config.root, config.build.outDir);
      isBuild = config.command === "build";
    },
    configureServer(server) { serve(server, false); },
    configurePreviewServer(server) { serve(server, true); },
    closeBundle() {
      const entry = path.join(out, "index.html");
      if (!isBuild || !fs.existsSync(entry)) return;
      fs.renameSync(entry, path.join(out, "app.html"));
      for (const [route, name] of publicPages) {
        const html = renderPage(name);
        fs.writeFileSync(path.join(out, name + ".html"), html);
        if (route === "/") fs.writeFileSync(entry, html);
        else if (route !== "/404") writePrettyFile(out, route, html);
      }
      for (const [route, destination] of aliases) writePrettyFile(out, route, redirectPage(destination));
    },
  };
}

export default defineConfig(({ mode }) => ({
  // No single-page fallback: a missing file answers 404 in dev and preview, as it does on the host.
  appType: "mpa",
  server: { host: "::", port: 8080 },
  plugins: [react(), mode === "development" && componentTagger(), marketingPages()].filter(Boolean),
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
}));
