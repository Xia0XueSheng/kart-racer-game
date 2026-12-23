/** Minimal static HTTP server for the offline game directory on port 8080. */
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";

const gameRoot = resolve("game");
const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
};

async function serveRequest(request, response) {
  try {
    const url = new URL(request.url || "/", "http://localhost");
    const requestedPath = url.pathname === "/" ? "/index.html" : decodeURIComponent(url.pathname);
    const filePath = resolve(gameRoot, `.${requestedPath}`);
    if (filePath !== gameRoot && !filePath.startsWith(gameRoot + sep)) {
      throw new Error("Path outside game directory");
    }
    const body = await readFile(filePath);
    response.setHeader("content-type", mimeTypes[extname(filePath)] || "application/octet-stream");
    response.end(body);
  } catch {
    response.statusCode = 404;
    response.end("Not found");
  }
}

createServer(serveRequest).listen(8080, "127.0.0.1");
