import {
  ecosystemRedirects,
  ecosystemPrefixRedirects,
} from "./ecosystem-routes.mjs";
import { createServer } from "node:http";
import { realpath, stat } from "node:fs/promises";
import { createReadStream } from "node:fs";
import { resolve, sep, extname } from "node:path";

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".woff2": "font/woff2",
};

export async function servePreview({ port, host, ecosystem = false }) {
  const root = await realpath(ecosystem ? "ecosystem" : "preview");
  const server = createServer(async (request, response) => {
    if (request.method !== "GET" && request.method !== "HEAD") {
      response.writeHead(405, { Allow: "GET, HEAD" }).end();
      return;
    }
    try {
      const url = new URL(request.url, "http://localhost");
      const prefix =
        ecosystem &&
        Object.keys(ecosystemPrefixRedirects).find((key) =>
          url.pathname.startsWith(key),
        );
      const target =
        ecosystem &&
        (Object.hasOwn(ecosystemRedirects, url.pathname)
          ? ecosystemRedirects[url.pathname]
          : prefix
            ? ecosystemPrefixRedirects[prefix] +
              url.pathname.slice(prefix.length)
            : "");
      if (target) {
        response.writeHead(302, { Location: target + url.search }).end();
        return;
      }
      const requested = resolve(root, "." + decodeURIComponent(url.pathname));
      if (requested !== root && !requested.startsWith(root + sep))
        throw new Error("Ruta inválida");
      const directory = (await stat(requested)).isDirectory();
      const file = await realpath(
        directory ? resolve(requested, "index.html") : requested,
      );
      if (!file.startsWith(root + sep))
        throw new Error("Archivo fuera de preview");
      if (directory && !url.pathname.endsWith("/")) {
        response
          .writeHead(308, { Location: url.pathname + "/" + url.search })
          .end();
        return;
      }
      const { size } = await stat(file);
      response.writeHead(200, {
        "Content-Type": mimeTypes[extname(file)] ?? "application/octet-stream",
        "Content-Length": size,
        "X-Content-Type-Options": "nosniff",
      });
      if (request.method === "HEAD") response.end();
      else
        createReadStream(file)
          .on("error", () => response.destroy())
          .pipe(response);
    } catch {
      response.writeHead(404).end("Archivo no encontrado");
    }
  });

  await new Promise((done, reject) => {
    server.once("error", reject);
    server.listen(port, host, () => {
      server.off("error", reject);
      done();
    });
  });
  return server;
}
