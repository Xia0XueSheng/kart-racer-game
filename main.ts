/**
 * Package the game and screenshots and write the make.fun dossier.
 */
import { cp, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { buildDossier } from "./vendor/makefun-game.ts";
const out = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");
await mkdir(out, { recursive: true });
await cp("game", resolve(out, "game"), { recursive: true, force: true });
await cp("screenshots", resolve(out, "screenshots"), {
  recursive: true,
  force: true,
});
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
await writeFile(resolve(out, "dossier.json"), buildDossier(out, caps));
