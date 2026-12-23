/**
 * render: Canvas scene rendering and composition.
 */
import { drawCoast } from "./track.js";
import { drawKart, drawGrid } from "./karts.js";
import { drawBoxes, drawItemEffects } from "./items.js";
import { drawHud, drawTitle, drawBanner, formatTime } from "./hud.js";
function drawStartArch(c) {
  c.fillStyle = "#252039";
  c.fillRect(300, 335, 22, 115);
  c.fillRect(958, 335, 22, 115);
  c.fillRect(300, 335, 680, 20);
  c.fillStyle = "#df3559";
  c.fillRect(385, 291, 510, 46);
  c.fillStyle = "#fff";
  c.font = "1000 29px system-ui";
  c.textAlign = "center";
  c.fillText("SUNSET GP", 640, 323);
  c.textAlign = "left";
  for (let x = 310; x < 350; x += 14) {
    c.fillStyle = x % 2 ? "#fff" : "#23243c";
    c.fillRect(x, 337, 14, 14);
  }
}
export function drawScene(c, s) {
  c.clearRect(0, 0, 1280, 720);
  drawCoast(c, s.t, s.mode);
  if (s.mode === "start") {
    drawStartArch(c);
    drawGrid(c);
    drawTitle(c);
    drawHud(c, s);
    return;
  }
  if (s.mode === "race" || s.mode === "item" || s.mode === "finish") {
    if (s.mode !== "finish") drawBoxes(c, s.t);
    for (let i = 0; i < 7; i++) {
      const x = 420 + i * 72,
        y = 520 - (i % 3) * 35;
      drawKart(c, x, y, 0.96, s.racers[i + 1].color);
    }
    drawKart(
      c,
      640 + s.steer * 35,
      630,
      1.72,
      s.player.color,
      true,
      s.drift ? -0.16 : 0,
    );
    drawItemEffects(c, s, s.t);
    drawHud(c, s);
  }
  if (s.mode === "race" && s.showLapBanner)
    drawBanner(c, "LAP 2 / 3", "#ffe45e");
  if (s.mode === "item") drawBanner(c, "ITEM ACQUIRED!", "#77f5ff");
  if (s.mode === "finish") {
    drawBanner(c, "1st PLACE!");
    c.fillStyle = "white";
    c.font = "bold 25px system-ui";
    c.fillText(
      `TOTAL ${formatTime(s.time)}   BEST LAP ${formatTime(s.bestLap)}`,
      470,
      380,
    );
    for (const p of s.confetti) {
      c.fillStyle = p.color;
      c.save();
      c.translate(p.x, p.y);
      c.rotate(p.r);
      c.fillRect(-5, -8, 10, 16);
      c.restore();
    }
  }
}
