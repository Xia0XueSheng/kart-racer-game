/** Composes the coast, racers, pickups, and HUD into each game scene. */
import { drawCoast } from "./track.js";
import { drawKart, drawGrid } from "./karts.js";
import { drawBoxes, drawItemEffects } from "./items.js";
import { drawHud, drawTitle, drawBanner, formatTime } from "./hud.js";

function drawStartArch(context) {
  context.fillStyle = "#252039";
  context.fillRect(300, 335, 22, 115);
  context.fillRect(958, 335, 22, 115);
  context.fillRect(300, 335, 680, 20);
  context.fillStyle = "#df3559";
  context.fillRect(385, 291, 510, 46);
  context.fillStyle = "#fff";
  context.font = "1000 29px system-ui";
  context.textAlign = "center";
  context.fillText("SUNSET GP", 640, 323);
  context.textAlign = "left";
  for (let tile = 0; tile < 3; tile += 1) {
    context.fillStyle = tile % 2 ? "#fff" : "#23243c";
    context.fillRect(310 + tile * 14, 337, 14, 14);
  }
}

function drawRivals(context, state) {
  for (let index = 0; index < 7; index += 1) {
    const x = 420 + index * 72;
    const y = 520 - (index % 3) * 35;
    drawKart(context, x, y, 0.96, state.racers[index + 1].color);
  }
}

function drawFinishConfetti(context, state) {
  drawBanner(context, "1st PLACE!");
  context.fillStyle = "white";
  context.font = "bold 25px system-ui";
  context.fillText(`TOTAL ${formatTime(state.time)}   BEST LAP ${formatTime(state.bestLap)}`, 470, 380);
  for (const piece of state.confetti) {
    context.fillStyle = piece.color;
    context.save();
    context.translate(piece.x, piece.y);
    context.rotate(piece.r);
    context.fillRect(-5, -8, 10, 16);
    context.restore();
  }
}

export function drawScene(context, state) {
  context.clearRect(0, 0, 1280, 720);
  drawCoast(context, state.t, state.mode);
  if (state.mode === "start") {
    drawStartArch(context);
    drawGrid(context);
    drawTitle(context);
    drawHud(context, state);
    return;
  }
  if (!["race", "item", "finish"].includes(state.mode)) return;
  if (state.mode !== "finish") drawBoxes(context, state.t);
  drawRivals(context, state);
  drawKart(context, 640 + state.steer * 35, 630, 1.72, state.player.color, true, state.drift ? -0.16 : 0);
  drawItemEffects(context, state, state.t);
  drawHud(context, state);
  if (state.mode === "race" && state.showLapBanner) drawBanner(context, "LAP 2 / 3");
  if (state.mode === "item") drawBanner(context, "ITEM ACQUIRED!", "#77f5ff");
  if (state.mode === "finish") drawFinishConfetti(context, state);
}
