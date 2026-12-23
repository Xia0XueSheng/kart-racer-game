/** Copies the playable build and screenshots, then writes the make.fun dossier. */
import { cp, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { buildDossier } from "./vendor/makefun-game.ts";

const outputDirectory = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");
const gameDestination = resolve(outputDirectory, "game");
const screenshotDestination = resolve(outputDirectory, "screenshots");
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

await mkdir(outputDirectory, { recursive: true });
await cp("game", gameDestination, { recursive: true, force: true });
await cp("screenshots", screenshotDestination, { recursive: true, force: true });
const dossier = buildDossier(outputDirectory, caps);
await writeFile(resolve(outputDirectory, "dossier.json"), dossier);
