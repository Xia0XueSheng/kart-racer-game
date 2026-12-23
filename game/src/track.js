/**
 * track: Coastal track geometry, scenery, and perspective road drawing.
 */
export const TRACK = { length: 6000, segments: 120 };
export function roadCurve(i) {
  return Math.sin(i * 0.071) * 0.8 + Math.sin(i * 0.023) * 0.55;
}
export function roadPoint(progress, lateral = 0) {
  const z = ((progress % TRACK.length) / TRACK.length) * TRACK.segments;
  const index = Math.floor(z),
    fraction = z - index;
  return {
    x:
      (roadCurve(index) + roadCurve(index + 1) * fraction) * 230 +
      lateral * 520,
    y: 0,
    index,
  };
}
function drawSky(c) {
  const sky = c.createLinearGradient(0, 0, 0, 470);
  [
    ["#321b63", 0],
    ["#b63d82", 0.42],
    ["#ff7656", 0.77],
    ["#ffc36a", 1],
  ].forEach(([color, stop]) => sky.addColorStop(stop, color));
  c.fillStyle = sky;
  c.fillRect(0, 0, 1280, 470);
  c.fillStyle = "#ffe47d";
  c.beginPath();
  c.arc(960, 245, 84, 0, Math.PI * 2);
  c.fill();
  // Puffy clouds and tiny migrating bird silhouettes.
  for (let i = 0; i < 5; i++) {
    const x = 70 + i * 245 + Math.sin(i + 0.2) * 30;
    const y = 115 + (i % 2) * 55;
    c.fillStyle = "rgba(255,202,209,.42)";
    c.beginPath();
    c.ellipse(x, y, 54, 12, 0, 0, 7);
    c.ellipse(x + 18, y - 8, 25, 15, 0, 0, 7);
    c.fill();
  }
  c.strokeStyle = "#3b2450";
  c.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    let x = 320 + i * 42,
      y = 220 + (i % 2) * 18;
    c.beginPath();
    c.moveTo(x - 9, y);
    c.quadraticCurveTo(x, y - 9, x + 9, y);
    c.stroke();
  }
}
function drawSea(c, t) {
  const sea = c.createLinearGradient(0, 340, 0, 570);
  sea.addColorStop(0, "#28c9c2");
  sea.addColorStop(1, "#087889");
  c.fillStyle = sea;
  c.fillRect(0, 340, 1280, 230);
  c.fillStyle = "#f6cb83";
  c.beginPath();
  c.moveTo(0, 438);
  c.lineTo(490, 420);
  c.lineTo(430, 570);
  c.lineTo(0, 570);
  c.fill();
  for (let i = 0; i < 75; i++) {
    const x = (i * 97 + t * 20) % 1280,
      y = 360 + (i % 12) * 13;
    c.fillStyle = `rgba(213,255,225,${0.22 + (i % 3) * 0.12})`;
    c.fillRect(x, y, 12 + (i % 4) * 5, 2);
  }
}
function drawRoad(c, t, mode) {
  c.fillStyle = "#45a85f";
  c.fillRect(0, 450, 1280, 270);
  c.fillStyle = "#d8b77f";
  c.fillRect(0, 455, 1280, 32);
  const horizon = 400;
  for (let row = 0; row < 20; row++) {
    const y = horizon + row * 16,
      width = 130 + row * 34;
    const bend =
      Math.sin(t * 0.18 + row * 0.12) * 22 + Math.sin(row * 0.15) * row * 3;
    c.fillStyle = row % 2 ? "#626875" : "#707582";
    c.beginPath();
    c.moveTo(640 - width + bend, y);
    c.lineTo(640 + width + bend, y);
    c.lineTo(658 + width + bend, y + 16);
    c.lineTo(622 - width + bend, y + 16);
    c.fill();
    // Continuous curb rails with alternating red and ivory panels.
    const panel = 23;
    const left = 640 - width - 15 + bend,
      right = 640 + width + bend;
    c.fillStyle = row % 2 ? "#fff0d0" : "#e9445d";
    c.fillRect(left, y, 16, 16);
    c.fillRect(right, y, 16, 16);
    if (row % 2) c.fillStyle = "#e9445d";
    else c.fillStyle = "#fff0d0";
    c.fillRect(left, y + 8, 16, 8);
    c.fillRect(right, y + 8, 16, 8);
    void panel;
  }
  c.strokeStyle = "#ffe9c7";
  c.lineWidth = 4;
  c.setLineDash([25, 24]);
  c.beginPath();
  c.moveTo(640, 405);
  c.lineTo(640, 720);
  c.stroke();
  c.setLineDash([]);
  if (mode === "start" || mode === "finish") drawCheckeredLine(c);
}
function drawCheckeredLine(c) {
  for (let i = 0; i < 16; i++) {
    c.fillStyle = i % 2 ? "#20233a" : "#fff";
    c.fillRect(430 + i * 27, 430, 27, 15);
    c.fillStyle = i % 2 ? "#fff" : "#20233a";
    c.fillRect(430 + i * 27, 445, 27, 15);
  }
}
function drawPalm(c, x, y, side) {
  c.strokeStyle = "#382943";
  c.lineWidth = 8;
  c.beginPath();
  c.moveTo(x, y + 76);
  c.lineTo(x + side * 12, y);
  c.stroke();
  for (let k = 0; k < 6; k++) {
    c.strokeStyle = k % 2 ? "#155d59" : "#27735f";
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(x + side * 12, y);
    c.quadraticCurveTo(
      x + side * (34 + k * 4),
      y - 34,
      x + side * (54 + k * 8),
      y - 18,
    );
    c.stroke();
  }
}
function drawLandmarks(c) {
  for (let i = 0; i < 14; i++) {
    const side = i % 2 ? -1 : 1,
      x = side * (50 + i * 45),
      y = 380 + (i % 3) * 16;
    drawPalm(c, x, y, side);
  }
  // Red and ivory striped lighthouse with sweeping golden beacon.
  c.save();
  c.globalAlpha = 0.2;
  c.fillStyle = "#fff6a2";
  c.beginPath();
  c.moveTo(1142, 312);
  c.lineTo(820, 375);
  c.lineTo(1142, 350);
  c.fill();
  c.restore();
  for (let i = 0; i < 6; i++) {
    c.fillStyle = i % 2 ? "#fff0d4" : "#e6535b";
    c.fillRect(1130, 315 + i * 15, 30, 15);
  }
  c.fillStyle = "#f5c955";
  c.fillRect(1123, 300, 44, 15);
  c.fillStyle = "#30223f";
  c.fillRect(60, 391, 190, 64);
  for (let x = 68; x < 245; x += 18) {
    c.fillStyle = "#ff576b";
    c.fillRect(x, 402, 10, 48);
  }
  c.fillStyle = "#ffe56a";
  c.font = "bold 15px sans-serif";
  c.fillText("SHORELINE GP", 78, 389);
  for (let i = 0; i < 4; i++) {
    const x = 90 + i * 115,
      y = 432 + (i % 2) * 5;
    c.fillStyle = "#fff";
    c.fillRect(x, y, 24, 25);
    c.fillStyle = i % 2 ? "#ff4e71" : "#26c9bc";
    c.beginPath();
    c.moveTo(x - 8, y);
    c.lineTo(x + 12, y - 26);
    c.lineTo(x + 32, y);
    c.fill();
  }
}
export function drawCoast(c, t, mode = "race") {
  drawSky(c);
  drawSea(c, t);
  drawLandmarks(c);
  drawRoad(c, t, mode);
}
