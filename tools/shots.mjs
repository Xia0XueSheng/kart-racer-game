import { chromium } from "/home/hatch/workspace/tools/shots/node_modules/playwright-core/index.mjs";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
const srv = createServer(async (req, res) => {
  try {
    let p = (req.url || "/").split("?")[0];
    if (p === "/") p = "/index.html";
    let d = await readFile(join("game", p));
    res.setHeader(
      "content-type",
      extname(p) === ".js" ? "text/javascript" : "text/html",
    );
    res.end(d);
  } catch {
    res.statusCode = 404;
    res.end();
  }
}).listen(0, "127.0.0.1");
await new Promise((r) => srv.once("listening", r));
const port = srv.address().port,
  b = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
for (const [i, m] of ["start", "race", "item", "finish"].entries()) {
  const p = await b.newPage({
    viewport: { width: 1280, height: 720 },
    deviceScaleFactor: 1,
  });
  await p.goto(`http://127.0.0.1:${port}/?shot=${m}&seed=1`);
  await p.waitForTimeout(650);
  await p.screenshot({
    path: `screenshots/${i + 1}-${m}.jpg`,
    type: "jpeg",
    quality: 80,
  });
  await p.close();
}
await b.close();
srv.close();
