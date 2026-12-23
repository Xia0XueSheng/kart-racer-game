import { chromium } from "/home/hatch/workspace/tools/shots/node_modules/playwright-core/index.mjs";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
const server = createServer(async (req, res) => {
  try {
    const path = (req.url || "/").split("?")[0];
    const file = join("game", path === "/" ? "index.html" : path);
    res.setHeader("content-type", extname(file) === ".js" ? "text/javascript" : "text/html");
    res.end(await readFile(file));
  } catch { res.statusCode = 404; res.end(); }
}).listen(0, "127.0.0.1");
await new Promise((resolve) => server.once("listening", resolve));
const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
const page = await browser.newPage();
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
await page.goto(`http://127.0.0.1:${server.address().port}/`);
await page.keyboard.press("Enter");
await page.keyboard.down("ArrowUp");
await page.keyboard.down("ArrowRight");
await page.waitForTimeout(4000);
await page.keyboard.up("ArrowUp");
await page.keyboard.up("ArrowRight");
const evidence = await page.evaluate(() => window.__raceDebug());
console.log(JSON.stringify({ evidence, pageErrors: errors }, null, 2));
if (!evidence.active || evidence.speed <= 0 || evidence.time < 3.5 || errors.length) process.exitCode = 1;
await browser.close();
server.close();
