/**
 * Serve the static game directory locally on port 8080.
 */
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
const root = resolve("game");
createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", "http://localhost"),
      path = resolve(root, "." + decodeURIComponent(url.pathname));
    if (path !== root && !path.startsWith(root + sep)) throw Error("bad path");
    const data = await readFile(
      path === "" + root ? resolve(root, "index.html") : path,
    );
    res.setHeader(
      "content-type",
      extname(path) === ".js"
        ? "text/javascript; charset=utf-8"
        : extname(path) === ".html"
          ? "text/html; charset=utf-8"
          : "application/octet-stream",
    );
    res.end(data);
  } catch {
    res.statusCode = 404;
    res.end("Not found");
  }
}).listen(8080, "127.0.0.1");
