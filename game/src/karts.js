/**
 * karts: Kart construction, grid layout, and rival racer simulation.
 */
export const COLORS = [
  "#ff3864",
  "#19e0d2",
  "#ffd447",
  "#a965ff",
  "#ff8c39",
  "#5bea65",
  "#f4f2ff",
  "#ff52c5",
];
export function makeRacers() {
  return COLORS.map((color, id) => ({
    id,
    color,
    progress: id === 0 ? 0 : -id * 18,
    lateral: id === 0 ? 0 : id % 2 ? -0.52 : 0.52,
    speed: 0,
    spin: 0,
    finished: false,
  }));
}
export function drawKart(c, x, y, scale, color, player = false, lean = 0) {
  c.save();
  c.translate(x, y);
  c.rotate(lean);
  c.scale(scale, scale);
  c.fillStyle = "rgba(5,7,22,.58)";
  c.beginPath();
  c.ellipse(0, 13, 48, 20, 0, 0, 7);
  c.fill();
  // Four chunky tires, metal hubs and bright fenders.
  for (const [wx, wy] of [
    [-34, -1],
    [25, -1],
    [-31, 12],
    [22, 12],
  ]) {
    c.fillStyle = "#171827";
    c.beginPath();
    c.roundRect(wx, wy, 15, 20, 4);
    c.fill();
    c.fillStyle = "#b9cbd0";
    c.beginPath();
    c.arc(wx + 7, wy + 10, 4, 0, 7);
    c.fill();
  }
  c.fillStyle = color;
  c.beginPath();
  c.moveTo(-39, -13);
  c.lineTo(-29, -32);
  c.lineTo(28, -32);
  c.lineTo(40, -13);
  c.lineTo(32, 15);
  c.lineTo(-31, 15);
  c.closePath();
  c.fill();
  c.fillStyle = "#f8d84e";
  c.fillRect(-35, -9, 9, 12);
  c.fillRect(27, -9, 9, 12);
  // Spoiler, rear pipes, number roundel.
  c.fillStyle = "#24263a";
  c.fillRect(-34, -35, 68, 6);
  c.fillRect(-27, -39, 6, 8);
  c.fillRect(21, -39, 6, 8);
  c.fillStyle = "#d7dfe0";
  c.fillRect(-22, 13, 9, 7);
  c.fillRect(13, 13, 9, 7);
  c.fillStyle = "#fff4d8";
  c.beginPath();
  c.arc(0, -12, 11, 0, 7);
  c.fill();
  c.fillStyle = "#27213f";
  c.font = "bold 13px sans-serif";
  c.textAlign = "center";
  c.fillText(String(player ? 1 : 2), 0, -8);
  // Driver torso, visible arms, helmet visor stripe.
  c.fillStyle = "#252848";
  c.fillRect(-18, -31, 36, 16);
  c.strokeStyle = "#ffd2a7";
  c.lineWidth = 5;
  c.beginPath();
  c.moveTo(-15, -27);
  c.lineTo(-25, -18);
  c.moveTo(15, -27);
  c.lineTo(25, -18);
  c.stroke();
  c.fillStyle = "#ffd2a7";
  c.beginPath();
  c.arc(0, -34, 13, 0, 7);
  c.fill();
  c.fillStyle = player ? "#fff16a" : "#29295f";
  c.beginPath();
  c.arc(0, -37, 14, Math.PI, Math.PI * 2);
  c.fill();
  c.fillStyle = "#73edff";
  c.fillRect(-10, -38, 20, 4);
  c.restore();
}
export function updateRivals(racers, dt, player) {
  for (const r of racers) {
    if (!r.id) continue;
    if (r.spin > 0) {
      r.spin -= dt;
      r.speed = Math.max(0, r.speed - 240 * dt);
      continue;
    }
    const gap = player.progress - r.progress,
      target = 245 + Math.sin(r.id * 3) * 15 + (gap > 0 && gap < 260 ? 26 : 0);
    r.speed += (target - r.speed) * dt * 0.7;
    r.progress += r.speed * dt;
    r.lateral = Math.sin(r.progress * 0.004 + r.id) * 0.43;
    if (r.progress >= 18000) r.finished = true;
  }
}
export function drawGrid(c) {
  for (let i = 0; i < 7; i++) {
    let row = Math.floor(i / 2),
      col = i % 2;
    drawKart(
      c,
      460 + col * 355 + (row % 2) * 30,
      510 - row * 49,
      1.16,
      COLORS[i + 1],
    );
  }
  drawKart(c, 640, 635, 1.72, COLORS[0], true);
}
