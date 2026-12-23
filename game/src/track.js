/**
 * Coastal scenery, road geometry, roadside props, and start/finish markings.
 */
export const TRACK = { length: 6000, segments: 120 };

export function roadCurve(segment) {
  return Math.sin(segment * 0.071) * 0.8 + Math.sin(segment * 0.023) * 0.55;
}

export function roadPoint(progress, lateral = 0) {
  const segmentPosition = (progress % TRACK.length) / TRACK.length * TRACK.segments;
  const segment = Math.floor(segmentPosition);
  const fraction = segmentPosition - segment;
  const curve = roadCurve(segment) + roadCurve(segment + 1) * fraction;
  return { x: curve * 230 + lateral * 520, y: 0, index: segment };
}

function drawSky(context) {
  const sky = context.createLinearGradient(0, 0, 0, 470);
  sky.addColorStop(0, "#321b63");
  sky.addColorStop(0.42, "#b63d82");
  sky.addColorStop(0.77, "#ff7656");
  sky.addColorStop(1, "#ffc36a");
  context.fillStyle = sky;
  context.fillRect(0, 0, 1280, 470);
  context.fillStyle = "#ffe47d";
  context.beginPath();
  context.arc(960, 245, 84, 0, Math.PI * 2);
  context.fill();

  // Soft clouds and distant seabirds add motion to the sunset sky.
  for (let index = 0; index < 5; index += 1) {
    const x = 70 + index * 245 + Math.sin(index + 0.2) * 30;
    const y = 115 + (index % 2) * 55;
    context.fillStyle = "rgba(255,202,209,0.42)";
    context.beginPath();
    context.ellipse(x, y, 54, 12, 0, 0, Math.PI * 2);
    context.ellipse(x + 18, y - 8, 25, 15, 0, 0, Math.PI * 2);
    context.fill();
  }
  context.strokeStyle = "#3b2450";
  context.lineWidth = 3;
  for (let index = 0; index < 4; index += 1) {
    const x = 320 + index * 42;
    const y = 220 + (index % 2) * 18;
    context.beginPath();
    context.moveTo(x - 9, y);
    context.quadraticCurveTo(x, y - 9, x + 9, y);
    context.stroke();
  }
}

function drawSea(context, time) {
  const sea = context.createLinearGradient(0, 340, 0, 570);
  sea.addColorStop(0, "#28c9c2");
  sea.addColorStop(1, "#087889");
  context.fillStyle = sea;
  context.fillRect(0, 340, 1280, 230);
  context.fillStyle = "#f6cb83";
  context.beginPath();
  context.moveTo(0, 438);
  context.lineTo(490, 420);
  context.lineTo(430, 570);
  context.lineTo(0, 570);
  context.fill();
  for (let index = 0; index < 75; index += 1) {
    const x = (index * 97 + time * 20) % 1280;
    const y = 360 + (index % 12) * 13;
    context.fillStyle = `rgba(213,255,225,${0.22 + (index % 3) * 0.12})`;
    context.fillRect(x, y, 12 + (index % 4) * 5, 2);
  }
}

function drawPalm(context, x, y, side) {
  context.strokeStyle = "#382943";
  context.lineWidth = 8;
  context.beginPath();
  context.moveTo(x, y + 76);
  context.lineTo(x + side * 12, y);
  context.stroke();
  for (let leaf = 0; leaf < 6; leaf += 1) {
    context.strokeStyle = leaf % 2 ? "#155d59" : "#27735f";
    context.lineWidth = 5;
    context.beginPath();
    context.moveTo(x + side * 12, y);
    context.quadraticCurveTo(x + side * (34 + leaf * 4), y - 34, x + side * (54 + leaf * 8), y - 18);
    context.stroke();
  }
}

function drawLandmarks(context) {
  for (let index = 0; index < 14; index += 1) {
    const side = index % 2 ? -1 : 1;
    drawPalm(context, side * (50 + index * 45), 380 + (index % 3) * 16, side);
  }
  // Lighthouse stripes and its broad sunset beam.
  context.save();
  context.globalAlpha = 0.2;
  context.fillStyle = "#fff6a2";
  context.beginPath();
  context.moveTo(1142, 312);
  context.lineTo(820, 375);
  context.lineTo(1142, 350);
  context.fill();
  context.restore();
  for (let stripe = 0; stripe < 6; stripe += 1) {
    context.fillStyle = stripe % 2 ? "#fff0d4" : "#e6535b";
    context.fillRect(1130, 315 + stripe * 15, 30, 15);
  }
  context.fillStyle = "#f5c955";
  context.fillRect(1123, 300, 44, 15);
  context.fillStyle = "#30223f";
  context.fillRect(60, 391, 190, 64);
  for (let x = 68; x < 245; x += 18) {
    context.fillStyle = "#ff576b";
    context.fillRect(x, 402, 10, 48);
  }
  context.fillStyle = "#ffe56a";
  context.font = "bold 15px sans-serif";
  context.fillText("SHORELINE GP", 78, 389);
  for (let index = 0; index < 4; index += 1) {
    const x = 90 + index * 115;
    const y = 432 + (index % 2) * 5;
    context.fillStyle = "#fff";
    context.fillRect(x, y, 24, 25);
    context.fillStyle = index % 2 ? "#ff4e71" : "#26c9bc";
    context.beginPath();
    context.moveTo(x - 8, y);
    context.lineTo(x + 12, y - 26);
    context.lineTo(x + 32, y);
    context.fill();
  }
}

function drawCheckeredLine(context) {
  for (let tile = 0; tile < 16; tile += 1) {
    context.fillStyle = tile % 2 ? "#20233a" : "#fff";
    context.fillRect(430 + tile * 27, 430, 27, 15);
    context.fillStyle = tile % 2 ? "#fff" : "#20233a";
    context.fillRect(430 + tile * 27, 445, 27, 15);
  }
}

function drawRoad(context, time, mode) {
  context.fillStyle = "#45a85f";
  context.fillRect(0, 450, 1280, 270);
  context.fillStyle = "#d8b77f";
  context.fillRect(0, 455, 1280, 32);
  for (let row = 0; row < 20; row += 1) {
    const y = 400 + row * 16;
    const width = 130 + row * 34;
    const bend = Math.sin(time * 0.18 + row * 0.12) * 22 + Math.sin(row * 0.15) * row * 3;
    context.fillStyle = row % 2 ? "#626875" : "#707582";
    context.beginPath();
    context.moveTo(640 - width + bend, y);
    context.lineTo(640 + width + bend, y);
    context.lineTo(658 + width + bend, y + 16);
    context.lineTo(622 - width + bend, y + 16);
    context.fill();
    context.fillStyle = row % 2 ? "#fff0d0" : "#e9445d";
    context.fillRect(625 - width + bend, y, 16, 16);
    context.fillRect(640 + width + bend, y, 16, 16);
  }
  context.strokeStyle = "#ffe9c7";
  context.lineWidth = 4;
  context.setLineDash([25, 24]);
  context.beginPath();
  context.moveTo(640, 405);
  context.lineTo(640, 720);
  context.stroke();
  context.setLineDash([]);
  if (mode === "start" || mode === "finish") drawCheckeredLine(context);
}

export function drawCoast(context, time, mode = "race") {
  drawSky(context);
  drawSea(context, time);
  drawLandmarks(context);
  drawRoad(context, time, mode);
}
