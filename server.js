import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "dist");
const port = Number(process.env.PORT) || 8080;

const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mp4": "video/mp4",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webm": "video/webm",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

function insideRoot(file) {
  const normalized = normalize(file);
  return normalized === root || normalized.startsWith(`${root}${sep}`);
}

const server = createServer((request, response) => {
  const url = new URL(request.url || "/", "http://127.0.0.1");
  let file = join(root, decodeURIComponent(url.pathname));

  if (!insideRoot(file)) {
    response.writeHead(400);
    response.end();
    return;
  }

  if (!existsSync(file) || !statSync(file).isFile()) {
    file = join(root, "index.html");
  }

  response.writeHead(200, {
    "Content-Type": types[extname(file)] || "application/octet-stream",
    "Cache-Control": file.endsWith("index.html")
      ? "no-cache"
      : "public, max-age=3600",
  });
  createReadStream(file).pipe(response);
});

server.listen(port, () => {
  console.log(`Retroaridos escuchando en el puerto ${port}`);
});
