/** Kart graphics, starting grid, and lightweight AI rival simulation. */
export const COLORS = ["#ff3864", "#19e0d2", "#ffd447", "#a965ff", "#ff8c39", "#5bea65", "#f4f2ff", "#ff52c5"];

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

export function drawKart(context, x, y, scale, color, player = false, lean = 0) {
  context.save();
  context.translate(x, y);
  context.rotate(lean);
  context.scale(scale, scale);
  context.fillStyle = "rgba(5,7,22,0.58)";
  context.beginPath();
  context.ellipse(0, 13, 48, 20, 0, 0, Math.PI * 2);
  context.fill();
  // Chunky rubber tires have visible metal hubs.
  for (const [wheelX, wheelY] of [[-34, -1], [25, -1], [-31, 12], [22, 12]]) {
    context.fillStyle = "#171827";
    context.beginPath();
    context.roundRect(wheelX, wheelY, 15, 20, 4);
    context.fill();
    context.fillStyle = "#b9cbd0";
    context.beginPath();
    context.arc(wheelX + 7, wheelY + 10, 4, 0, Math.PI * 2);
    context.fill();
  }
  context.fillStyle = color;
  context.beginPath();
  context.moveTo(-39, -13);
  context.lineTo(-29, -32);
  context.lineTo(28, -32);
  context.lineTo(40, -13);
  context.lineTo(32, 15);
  context.lineTo(-31, 15);
  context.closePath();
  context.fill();
  context.fillStyle = "#f8d84e";
  context.fillRect(-35, -9, 9, 12);
  context.fillRect(27, -9, 9, 12);
  context.fillStyle = "#24263a";
  context.fillRect(-34, -35, 68, 6);
  context.fillRect(-27, -39, 6, 8);
  context.fillRect(21, -39, 6, 8);
  context.fillStyle = "#d7dfe0";
  context.fillRect(-22, 13, 9, 7);
  context.fillRect(13, 13, 9, 7);
  // The roundel makes the driver and kart read clearly at screenshot scale.
  context.fillStyle = "#fff4d8";
  context.beginPath();
  context.arc(0, -12, 11, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#27213f";
  context.font = "bold 13px sans-serif";
  context.textAlign = "center";
  context.fillText(String(player ? 1 : 2), 0, -8);
  context.fillStyle = "#252848";
  context.fillRect(-18, -31, 36, 16);
  context.strokeStyle = "#ffd2a7";
  context.lineWidth = 5;
  context.beginPath();
  context.moveTo(-15, -27);
  context.lineTo(-25, -18);
  context.moveTo(15, -27);
  context.lineTo(25, -18);
  context.stroke();
  context.fillStyle = "#ffd2a7";
  context.beginPath();
  context.arc(0, -34, 13, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = player ? "#fff16a" : "#29295f";
  context.beginPath();
  context.arc(0, -37, 14, Math.PI, Math.PI * 2);
  context.fill();
  context.fillStyle = "#73edff";
  context.fillRect(-10, -38, 20, 4);
  context.restore();
}

export function updateRivals(racers, delta, player) {
  for (const rival of racers) {
    if (rival.id === 0) continue;
    if (rival.spin > 0) {
      rival.spin -= delta;
      rival.speed = Math.max(0, rival.speed - 240 * delta);
      continue;
    }
    const gap = player.progress - rival.progress;
    const targetSpeed = 245 + Math.sin(rival.id * 3) * 15 + (gap > 0 && gap < 260 ? 26 : 0);
    rival.speed += (targetSpeed - rival.speed) * delta * 0.7;
    rival.progress += rival.speed * delta;
    rival.lateral = Math.sin(rival.progress * 0.004 + rival.id) * 0.43;
    if (rival.progress >= 18000) rival.finished = true;
  }
}

export function drawGrid(context) {
  for (let index = 0; index < 7; index += 1) {
    const row = Math.floor(index / 2);
    const column = index % 2;
    drawKart(context, 460 + column * 355 + (row % 2) * 30, 510 - row * 49, 1.16, COLORS[index + 1]);
  }
  drawKart(context, 640, 635, 1.72, COLORS[0], true);
}
