/** Race information panels, title card, minimap, and large event banners. */
export function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainder = (seconds % 60).toFixed(1).padStart(4, "0");
  return `${minutes}:${remainder}`;
}

function ordinal(position) {
  if (position % 100 >= 11 && position % 100 <= 13) return "TH";
  return position % 10 === 1 ? "ST" : position % 10 === 2 ? "ND" : position % 10 === 3 ? "RD" : "TH";
}

function drawRacePanel(context, state) {
  context.fillStyle = "rgba(20,15,45,0.9)";
  context.fillRect(24, 22, 340, 118);
  context.fillStyle = "#fff";
  context.font = "900 31px system-ui";
  const lap = Math.min(3, Math.floor(state.player.progress / 6000) + 1);
  context.fillText(`LAP  ${lap} / 3`, 46, 65);
  context.fillStyle = "#ffe453";
  context.font = "1000 42px system-ui";
  context.fillText(`${state.position}${ordinal(state.position)}  /  8`, 44, 117);
}

function drawSpeedPanel(context, state) {
  context.fillStyle = "rgba(20,15,45,0.9)";
  context.fillRect(1030, 22, 226, 120);
  context.fillStyle = "#ffe453";
  context.font = "900 23px system-ui";
  context.fillText("SHORELINE GP", 1050, 55);
  context.fillStyle = "#fff";
  context.font = "900 34px system-ui";
  const speed = Math.round(state.shotSpeed ?? state.player.speed / 3.4);
  context.fillText(`${speed} km/h`, 1050, 100);
  context.font = "bold 18px system-ui";
  context.fillText(formatTime(state.time), 1051, 128);
}

function drawItemPanel(context, state) {
  context.fillStyle = "rgba(20,15,45,0.92)";
  context.fillRect(24, 626, 300, 70);
  context.font = "bold 23px system-ui";
  context.fillStyle = state.item?.color || "#fff";
  context.fillText(state.item ? `${state.item.icon}  ${state.item.name}` : "ITEM  ·  EMPTY", 42, 670);
}

function mapPoint(angle) {
  return {
    x: 1095 + Math.cos(angle) * 95 + Math.sin(angle * 3) * 15,
    y: 637 + Math.sin(angle) * 43,
  };
}

function drawMinimap(context, state) {
  context.fillStyle = "rgba(20,15,45,0.88)";
  context.fillRect(935, 574, 320, 126);
  context.strokeStyle = "#ffe09a";
  context.lineWidth = 3;
  context.beginPath();
  for (let point = 0; point <= 60; point += 1) {
    const position = mapPoint(point / 60 * Math.PI * 2);
    if (point === 0) context.moveTo(position.x, position.y);
    else context.lineTo(position.x, position.y);
  }
  context.closePath();
  context.stroke();
  for (const racer of state.racers) {
    const position = mapPoint(racer.progress / 6000 * Math.PI * 2);
    context.fillStyle = racer.color;
    context.beginPath();
    context.arc(position.x, position.y, 5, 0, Math.PI * 2);
    context.fill();
  }
}

export function drawHud(context, state) {
  drawRacePanel(context, state);
  drawSpeedPanel(context, state);
  drawItemPanel(context, state);
  drawMinimap(context, state);
}

export function drawTitle(context) {
  context.fillStyle = "rgba(29,17,58,0.78)";
  context.fillRect(165, 48, 950, 190);
  context.textAlign = "center";
  context.font = "1000 56px system-ui";
  context.fillStyle = "#ffe45e";
  context.fillText("SUNSET SHORELINE", 640, 111);
  context.fillStyle = "white";
  context.font = "900 43px system-ui";
  context.fillText("GRAND PRIX", 640, 157);
  context.font = "bold 21px system-ui";
  context.fillText("CLICK / ENTER TO START   •   WASD OR ARROWS TO DRIVE", 640, 198);
  context.fillText("SHIFT / SPACE DRIFT  •  E / CTRL USE ITEM", 640, 226);
  context.textAlign = "left";
}

export function drawBanner(context, text, color = "#ffe45e") {
  context.fillStyle = "rgba(23,15,50,0.9)";
  context.fillRect(350, 245, 580, 105);
  context.textAlign = "center";
  context.fillStyle = color;
  context.font = "1000 52px system-ui";
  context.fillText(text, 640, 315);
  context.textAlign = "left";
}
