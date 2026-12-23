/** Copies this repository's game and screenshots, then writes its make.fun dossier. */
import { cp, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repositoryDirectory = fileURLToPath(new URL(".", import.meta.url));
const outputDirectory = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");
const gameSource = resolve(repositoryDirectory, "game");
const screenshotsSource = resolve(repositoryDirectory, "screenshots");
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

await mkdir(outputDirectory, { recursive: true });
await cp(gameSource, resolve(outputDirectory, "game"), { recursive: true, force: true });
await cp(screenshotsSource, resolve(outputDirectory, "screenshots"), { recursive: true, force: true });
const dossier = buildDossier(outputDirectory, caps);
await writeFile(resolve(outputDirectory, "dossier.json"), dossier);
